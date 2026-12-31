import type { Mode } from '../../engine/estimate'
import { Hybrid } from './Hybrid'
import { Onsite } from './Onsite'
import { Remote } from './Remote'
import type { SceneProps } from './Sign'

const places = { remote: Remote, hybrid: Hybrid, onsite: Onsite }

/**
 * Sulit at the new job: at a home desk, between home and office, or on the way there.
 * The headline above says the answer in full, so screen readers skip the picture.
 * Every place is drawn on the same 500 by 212 area, so the page never jumps.
 */
export function Scene({ mode, ...props }: SceneProps & { mode: Mode }) {
  const Place = places[mode]
  return (
    <svg className="scene" data-place={mode} viewBox="0 0 500 212" aria-hidden="true">
      <path
        d="M6 205h488"
        stroke="currentcolor"
        strokeWidth="4"
        strokeDasharray={mode === 'remote' ? undefined : '26 16'}
      />
      <Place {...props} />
    </svg>
  )
}
