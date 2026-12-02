export interface LegalInlineSegment {
  text: string
  bold?: boolean
  routeTo?: string
  href?: string
}

export type LegalBlock =
  | { type: 'paragraph'; segments: LegalInlineSegment[] }
  | { type: 'subheading'; title: string }
  | { type: 'list'; ordered: boolean; items: LegalInlineSegment[][] }

export interface LegalSection {
  id: string
  heading: string
  blocks: LegalBlock[]
}

export interface ParsedLegalDocument {
  title: string
  meta: LegalInlineSegment[][]
  intro: LegalBlock[]
  sections: LegalSection[]
}

function parseInline(raw: string): LegalInlineSegment[] {
  const segments: LegalInlineSegment[] = []
  // Handle [Insert link to /privacy], bold **...**, and bare https://... URLs
  const tokenRegex = /(\*\*[^*]+\*\*|\[Insert link to (\/[^\]]+)\]|https?:\/\/[^\s)]+)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: raw.slice(lastIndex, match.index) })
    }
    const token = match[0]
    if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({ text: token.slice(2, -2), bold: true })
    } else if (match[2]) {
      segments.push({ text: match[2], routeTo: match[2] })
    } else if (token.startsWith('http')) {
      segments.push({ text: token, href: token })
    }
    lastIndex = match.index + token.length
  }

  if (lastIndex < raw.length) {
    segments.push({ text: raw.slice(lastIndex) })
  }
  return segments
}

function slugify(heading: string, idx: number): string {
  const clean = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return clean ? `sec-${clean}` : `sec-${idx}`
}

export function parseLegalMarkdown(markdown: string): ParsedLegalDocument {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  let title = ''
  const meta: LegalInlineSegment[][] = []
  const intro: LegalBlock[] = []
  const sections: LegalSection[] = []

  let currentSection: LegalSection | null = null
  let pendingList: { ordered: boolean; items: LegalInlineSegment[][] } | null = null
  let inIntro = true

  function flushList() {
    if (!pendingList) return
    if (currentSection) {
      currentSection.blocks.push({
        type: 'list',
        ordered: pendingList.ordered,
        items: pendingList.items,
      })
    } else {
      intro.push({
        type: 'list',
        ordered: pendingList.ordered,
        items: pendingList.items,
      })
    }
    pendingList = null
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()

    if (!line || line === '---') {
      flushList()
      continue
    }

    if (line.startsWith('# ') && !title) {
      flushList()
      title = line.slice(2).trim()
      continue
    }

    if (line.startsWith('## ')) {
      flushList()
      inIntro = false
      const heading = line.slice(3).trim()
      currentSection = {
        id: slugify(heading, sections.length + 1),
        heading,
        blocks: [],
      }
      sections.push(currentSection)
      continue
    }

    if (line.startsWith('### ')) {
      flushList()
      const subTitle = line.slice(4).trim()
      if (currentSection) {
        currentSection.blocks.push({ type: 'subheading', title: subTitle })
      }
      continue
    }

    const bulletMatch = line.match(/^-\s+(.+)$/)
    const orderedMatch = line.match(/^\d+\.\s+(.+)$/)

    if (bulletMatch || orderedMatch) {
      const ordered = Boolean(orderedMatch)
      const itemText = (orderedMatch ? orderedMatch[1] : bulletMatch![1])!.trim()
      if (pendingList && pendingList.ordered === ordered) {
        pendingList.items.push(parseInline(itemText))
      } else {
        flushList()
        pendingList = { ordered, items: [parseInline(itemText)] }
      }
      continue
    }

    flushList()

    if (inIntro && (line.startsWith('**Effective Date:') || line.startsWith('**Last Updated:'))) {
      meta.push(parseInline(line))
      continue
    }

    const block: LegalBlock = { type: 'paragraph', segments: parseInline(line) }
    if (currentSection) {
      currentSection.blocks.push(block)
    } else {
      intro.push(block)
    }
  }

  flushList()

  return { title, meta, intro, sections }
}
