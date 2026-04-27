import type { Profile, IndexFile, Stats } from './types.js'

const BASE_URL = 'https://raw.githubusercontent.com/declared-md/index/main/data'

// sample data for development when the remote index is not yet available
const EMPTY_INDEX: IndexFile = {
  version: '1.0',
  indexed_at: null,
  count: 0,
  profiles: [],
}

const EMPTY_STATS: Stats = {
  version: '1.0',
  generated_at: null,
  totals: { people: 0, orgs: 0, projects: 0, invalid: 0 },
  by_location_type: {},
  by_country: {},
  top_tags: [],
  top_languages: [],
}

async function fetchIndex(name: string): Promise<IndexFile> {
  try {
    const res = await fetch(`${BASE_URL}/${name}.json`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.json()) as IndexFile
  } catch {
    // remote not available -- return empty index so build completes
    return EMPTY_INDEX
  }
}

export async function fetchPeople(): Promise<Profile[]> {
  const index = await fetchIndex('people')
  return index.profiles
}

export async function fetchOrgs(): Promise<Profile[]> {
  const index = await fetchIndex('orgs')
  return index.profiles
}

export async function fetchProjects(): Promise<Profile[]> {
  const index = await fetchIndex('projects')
  return index.profiles
}

export async function fetchStats(): Promise<Stats> {
  try {
    const res = await fetch(`${BASE_URL}/stats.json`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.json()) as Stats
  } catch {
    return EMPTY_STATS
  }
}

export function getField(profile: Profile, key: string): unknown {
  return profile.frontmatter[key]
}

export function getStringField(profile: Profile, key: string): string | undefined {
  const v = profile.frontmatter[key]
  return typeof v === 'string' ? v : undefined
}

export function getArrayField(profile: Profile, key: string): string[] {
  const v = profile.frontmatter[key]
  if (!Array.isArray(v)) return []
  return v.filter((x): x is string => typeof x === 'string')
}

export function getLinks(profile: Profile): Record<string, string> {
  const links = profile.frontmatter['links']
  if (!links || typeof links !== 'object' || Array.isArray(links)) return {}
  const result: Record<string, string> = {}
  for (const [k, v] of Object.entries(links as Record<string, unknown>)) {
    if (typeof v === 'string') result[k] = v
  }
  return result
}
