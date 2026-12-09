import { ref } from 'vue'
import { fetchGithub } from './fetchGithub'

const GITHUB_API = 'https://api.github.com/repos/QL-Win/QuickLook/releases/latest'
const RELEASES_PAGE = 'https://github.com/QL-Win/QuickLook/releases'

export interface Release {
  tag: string
  version: string
  msiUrl: string
  name: string
  publishedAt: string
}

// Shared state: every component that calls useRelease() sees the same values
const release = ref<Release | null>(null)
const loading = ref(false)
const error = ref('')

// Picks the installer we want out of GitHub's response
function toRelease(data: any): Release {
  const assets: any[] = data.assets ?? []
  const msi =
    assets.find((a) => a.name.endsWith('.msi') && !a.name.toLowerCase().includes('arm')) ??
    assets.find((a) => a.name.endsWith('.msi'))

  if (!msi) throw new Error('No .msi asset in latest release')

  const tag: string = data.tag_name ?? ''
  return {
    tag,
    version: tag.replace(/^v/, ''),
    msiUrl: msi.browser_download_url,
    name: msi.name,
    publishedAt: data.published_at ?? '',
  }
}

async function fetchRelease(): Promise<Release | null> {
  if (release.value) return release.value

  loading.value = true
  error.value = ''

  try {
    // If another component already asked, this waits for that same request
    release.value = await fetchGithub(GITHUB_API, toRelease)
    return release.value
  } catch (e: any) {
    error.value = e.message
    return null
  } finally {
    loading.value = false
  }
}

async function downloadLatestMsi(): Promise<void> {
  const latest = await fetchRelease()
  // If GitHub could not be reached, send people to the releases page
  window.location.href = latest ? latest.msiUrl : RELEASES_PAGE
}

export function useRelease() {
  return {
    release,
    loading,
    error,
    fetchRelease,
    downloadLatestMsi,
  }
}