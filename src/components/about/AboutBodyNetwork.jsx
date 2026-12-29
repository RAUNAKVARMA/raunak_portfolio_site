import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import AboutStoryStage from './AboutStoryStage'
import AboutManifestoStage from './AboutManifestoStage'
import Stats from '../Stats'
import AboutSkillsStage from './AboutSkillsStage'
import { refreshAboutScroll } from './aboutScrollMount'
import { useReducedMotionProfile } from '../../hooks/useReducedMotionProfile'
import '../../styles/about-body.css'

const AboutNetworkCanvas = lazy(() => import('./AboutNetworkCanvas'))

function AboutBodyNetwork() {
  const networkRef = useRef(null)
  const { prefersReducedMotion, isTouchLike } = useReducedMotionProfile()
  const showNetwork = !prefersReducedMotion && !isTouchLike

  useLayoutEffect(() => {
    refreshAboutScroll()
    const t = window.setTimeout(refreshAboutScroll, 180)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div ref={networkRef} className="about-body-network">
      {showNetwork ? (
        <Suspense fallback={null}>
          <AboutNetworkCanvas rootRef={networkRef} />
        </Suspense>
      ) : null}
      <AboutStoryStage />
      <AboutManifestoStage />
      <Stats />
      <AboutSkillsStage />
    </div>
  )
}

export default AboutBodyNetwork
