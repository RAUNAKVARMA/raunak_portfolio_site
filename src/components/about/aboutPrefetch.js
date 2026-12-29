let started = false
let musicStarted = false

/** Warm About route before navigation. */
export function prefetchAboutRoute() {
  if (started || typeof window === 'undefined') return
  started = true
  void import('../../pages/AboutPage')
  void import('./AboutNetworkCanvas')
}

/** Warm Music route so /beyond/music opens without a blank wait. */
export function prefetchMusicRoute() {
  if (musicStarted || typeof window === 'undefined') return
  musicStarted = true
  void import('../../pages/MusicPage')
  void import('../beyond/music/MusicExperience')
  void import('../beyond/music/MusicVideoStage')
}
