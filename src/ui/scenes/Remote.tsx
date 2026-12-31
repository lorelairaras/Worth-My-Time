import { Figure, paint } from '../Sulit'
import { Sign, type SceneProps } from './Sign'

const wood = '#b9793f'
const leaf = '#3fae74'

/** Sulit works at a desk at home. It is day outside, or night in the dark theme. */
export function Remote({ mood, sign }: SceneProps) {
  return (
    <>
      {/* Window */}
      <rect x="22" y="14" width="112" height="94" rx="8" fill="#a9defa" />
      <circle className="by-day" cx="104" cy="40" r="13" fill={paint.sun} />
      <path className="by-day" d="M34 62q3-13 16-10 6-12 18-5 14-3 13 15z" fill="#fff" />
      <g className="at-night">
        <rect x="22" y="14" width="112" height="94" rx="8" fill="#1d2f5a" />
        <path d="M108 28a15 15 0 1 0 8 25 17 17 0 0 1-8-25z" fill={paint.face} />
        <path
          d="M46 38h.1M64 60h.1M50 84h.1M100 82h.1"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <path d="M78 14v94M22 61h112" stroke="#f4f7f5" strokeWidth="5" />
      <rect
        x="22"
        y="14"
        width="112"
        height="94"
        rx="8"
        fill="none"
        stroke="#f4f7f5"
        strokeWidth="7"
      />

      <Sign x={300} y={14} size={0.8}>
        {sign}
      </Sign>

      <g className="scene-moves">
        <g transform="translate(150 8) scale(0.62)">
          <Figure mood={mood} />
        </g>
      </g>

      {/* Desk, laptop, mug and plant. The desk hides Sulit from the waist down. */}
      <path d="M66 156v48M434 156v48" stroke={wood} strokeWidth="11" strokeLinecap="round" />
      <rect x="66" y="150" width="368" height="50" fill="#95592a" />
      <rect x="48" y="142" width="404" height="13" rx="6.5" fill={wood} />
      <path d="M250 142l12-48h70l-12 48z" fill="#cfd9d4" stroke="#8b9b94" strokeWidth="3" />
      <circle cx="291" cy="118" r="8" fill={paint.sun} />
      <path
        d="M114 122h22v20h-22zM136 126q10 0 10 6t-10 6"
        fill="#e2382d"
        stroke="#e2382d"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g fill="none" stroke={leaf} strokeWidth="9" strokeLinecap="round">
        <path d="M410 116V88M409 112q-18-2-20-19M411 112q18-2 20-19" />
      </g>
      <path d="M394 114h32l-5 28h-22z" fill={paint.slipper} />
    </>
  )
}
