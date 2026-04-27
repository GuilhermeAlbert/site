export interface ProfileSource {
  repo: string
  path: string
  url: string
  raw_url: string
  location_type: 'profile_repo' | 'declared_repo' | 'dotgithub'
}

export interface Profile {
  handle: string
  name: string
  headline?: string
  frontmatter: Record<string, unknown>
  body_preview: string
  source: ProfileSource
  indexed_at: string
}

export interface IndexFile {
  version: string
  indexed_at: string | null
  count: number
  profiles: Profile[]
}

export interface Stats {
  version: string
  generated_at: string | null
  totals: {
    people: number
    orgs: number
    projects: number
    invalid: number
  }
  by_location_type: Record<string, number>
  by_country: Record<string, number>
  top_tags: Array<{ tag: string; count: number }>
  top_languages: Array<{ language: string; count: number }>
}
