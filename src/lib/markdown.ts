import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: false })

export function renderMarkdown(body: string): string {
  if (!body || body.trim() === '') return ''
  return marked.parse(body) as string
}
