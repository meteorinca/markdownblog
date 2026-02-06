function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function renderMarkdown(markdown: string): string {
  const lines = markdown.split('\n')
  const html: string[] = []
  let inCodeBlock = false
  let codeContent: string[] = []
  let codeLang = ''
  let inList = false
  let listType: 'ul' | 'ol' = 'ul'

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Code blocks
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        html.push(
          `<pre class="md-code-block"><code class="language-${codeLang}">${escapeHtml(codeContent.join('\n'))}</code></pre>`
        )
        codeContent = []
        codeLang = ''
        inCodeBlock = false
      } else {
        if (inList) {
          html.push(listType === 'ul' ? '</ul>' : '</ol>')
          inList = false
        }
        inCodeBlock = true
        codeLang = line.trim().replace('```', '') || 'text'
      }
      continue
    }

    if (inCodeBlock) {
      codeContent.push(line)
      continue
    }

    // Empty line
    if (line.trim() === '') {
      if (inList) {
        html.push(listType === 'ul' ? '</ul>' : '</ol>')
        inList = false
      }
      continue
    }

    // Headings
    const h1 = line.match(/^# (.+)/)
    if (h1) {
      if (inList) { html.push(listType === 'ul' ? '</ul>' : '</ol>'); inList = false }
      html.push(`<h1 class="md-h1">${inlineFormat(h1[1])}</h1>`)
      continue
    }
    const h2 = line.match(/^## (.+)/)
    if (h2) {
      if (inList) { html.push(listType === 'ul' ? '</ul>' : '</ol>'); inList = false }
      html.push(`<h2 class="md-h2">${inlineFormat(h2[1])}</h2>`)
      continue
    }
    const h3 = line.match(/^### (.+)/)
    if (h3) {
      if (inList) { html.push(listType === 'ul' ? '</ul>' : '</ol>'); inList = false }
      html.push(`<h3 class="md-h3">${inlineFormat(h3[1])}</h3>`)
      continue
    }

    // Blockquote
    const bq = line.match(/^>\s?(.*)/)
    if (bq) {
      if (inList) { html.push(listType === 'ul' ? '</ul>' : '</ol>'); inList = false }
      html.push(`<blockquote class="md-blockquote">${inlineFormat(bq[1])}</blockquote>`)
      continue
    }

    // Horizontal rule
    if (line.match(/^---+$/)) {
      if (inList) { html.push(listType === 'ul' ? '</ul>' : '</ol>'); inList = false }
      html.push('<hr class="md-hr" />')
      continue
    }

    // Unordered list
    const ul = line.match(/^[-*]\s+(.+)/)
    if (ul) {
      if (!inList || listType !== 'ul') {
        if (inList) html.push(listType === 'ul' ? '</ul>' : '</ol>')
        html.push('<ul class="md-ul">')
        inList = true
        listType = 'ul'
      }
      html.push(`<li>${inlineFormat(ul[1])}</li>`)
      continue
    }

    // Ordered list
    const ol = line.match(/^\d+\.\s+(.+)/)
    if (ol) {
      if (!inList || listType !== 'ol') {
        if (inList) html.push(listType === 'ul' ? '</ul>' : '</ol>')
        html.push('<ol class="md-ol">')
        inList = true
        listType = 'ol'
      }
      html.push(`<li>${inlineFormat(ol[1])}</li>`)
      continue
    }

    // Paragraph
    if (inList) { html.push(listType === 'ul' ? '</ul>' : '</ol>'); inList = false }
    html.push(`<p class="md-p">${inlineFormat(line)}</p>`)
  }

  if (inList) html.push(listType === 'ul' ? '</ul>' : '</ol>')
  if (inCodeBlock) {
    html.push(
      `<pre class="md-code-block"><code>${escapeHtml(codeContent.join('\n'))}</code></pre>`
    )
  }

  return html.join('\n')
}

function inlineFormat(text: string): string {
  let result = escapeHtml(text)

  // Images
  result = result.replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="md-img" />')

  // Links
  result = result.replace(
    /\[(.*?)\]\((.*?)\)/g,
    '<a href="$2" class="md-link" target="_blank" rel="noopener noreferrer">$1</a>'
  )

  // Bold + italic
  result = result.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')

  // Bold
  result = result.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')

  // Italic
  result = result.replace(/\*(.*?)\*/g, '<em>$1</em>')

  // Inline code
  result = result.replace(/`(.*?)`/g, '<code class="md-inline-code">$1</code>')

  return result
}
