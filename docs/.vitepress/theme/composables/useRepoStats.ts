import { ref } from 'vue'
import { fetchGithub } from './fetchGithub'

const GITHUB_API = 'https://api.github.com/repos/QL-Win/QuickLook'

export interface FormattedStat {
  endVal: number    // value passed to CountUp  e.g. 22.5
  suffix: string    // suffix passed to CountUp e.g. 'k'
  decimals: number  // decimal places           e.g. 1
  display: string   // static fallback          e.g. '22.5k'
}

export interface RepoStats {
  stars: number
  forks: number
  starsFormatted: FormattedStat
  forksFormatted: FormattedStat
  openIssues: number
  watchers: number
}

// Shared state: every component that calls useRepoStats() sees the same values
const stats = ref<RepoStats | null>(null)
const loading = ref(false)
const error = ref('')

function formatCount(n: number): FormattedStat {
  if (n >= 1000) {
    const val = Math.round(n / 100) / 10 // 22514 → 22.5
    const decimals = val % 1 === 0 ? 0 : 1
    return { endVal: val, suffix: 'k', decimals, display: `${val}k` }
  }
  return { endVal: n, suffix: '', decimals: 0, display: String(n) }
}

function toStats(data: any): RepoStats {
  const stars = data.stargazers_count ?? 0
  const forks = data.forks_count ?? 0
  return {
    stars,
    forks,
    starsFormatted: formatCount(stars),
    forksFormatted: formatCount(forks),
    openIssues: data.open_issues_count ?? 0,
    // GitHub's "watchers_count" is just the star count; real watchers are "subscribers_count"
    watchers: data.subscribers_count ?? 0,
  }
}

async function fetchRepoStats(): Promise<RepoStats | null> {
  if (stats.value) return stats.value

  loading.value = true
  error.value = ''

  try {
    stats.value = await fetchGithub(GITHUB_API, toStats, (s) => typeof s?.stars === 'number' && !!s?.starsFormatted)
    return stats.value
  } catch (e: any) {
    error.value = e.message
    return null
  } finally {
    loading.value = false
  }
}

export function useRepoStats() {
  return {
    stats,
    loading,
    error,
    fetchRepoStats,
  }
}
