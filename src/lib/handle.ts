export function profileUrl(kind: 'people' | 'orgs' | 'projects', handle: string): string {
  return `/${kind}/${handle}`
}

export function dirUrl(kind: 'people' | 'orgs' | 'projects'): string {
  return `/${kind}`
}

export function tagFilterUrl(kind: 'people' | 'orgs' | 'projects', tag: string): string {
  return `/${kind}?tag=${encodeURIComponent(tag)}`
}

export function locationFilterUrl(kind: 'people' | 'orgs' | 'projects', location: string): string {
  return `/${kind}?location=${encodeURIComponent(location)}`
}

export function sourceGitHubUrl(repo: string, path: string): string {
  return `https://github.com/${repo}/blob/HEAD/${path}`
}

export function kindLabel(kind: 'people' | 'orgs' | 'projects'): string {
  switch (kind) {
    case 'people': return 'people'
    case 'orgs': return 'orgs'
    case 'projects': return 'projects'
  }
}

export function singularLabel(kind: 'people' | 'orgs' | 'projects'): string {
  switch (kind) {
    case 'people': return 'person'
    case 'orgs': return 'org'
    case 'projects': return 'project'
  }
}

export function standardName(kind: 'people' | 'orgs' | 'projects'): string {
  switch (kind) {
    case 'people': return 'whoami.md'
    case 'orgs': return 'whois.md'
    case 'projects': return 'whatis.md'
  }
}
