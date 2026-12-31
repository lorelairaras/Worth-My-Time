import type { ReactNode } from 'react'
import type { Estimate } from '../../engine/estimate'
import { losesMoney, monthlyCash } from '../words'

/**
 * Sulit, the mascot. The name is Filipino for "worth it".
 * A little sun with eight rays, like the one on the Philippine flag, and a clock
 * for a face. The office ID and tsinelas (slippers) say work and home.
 */
export const moods = ['excited', 'happy', 'calm', 'tired', 'sad', 'puzzled'] as const
export type Mood = (typeof moods)[number]

/** Picks the face that fits the answer. More money for less per hour is the tiring one. */
export function moodOf(a: Estimate, b: Estimate): Mood {
  if (losesMoney(b)) return 'sad'
  if (losesMoney(a)) return 'excited'
  const month = monthlyCash(b) - monthlyCash(a)
  const hour = b.hourly - a.hourly
  if (hour > 0) return month >= 0 ? 'excited' : 'happy'
  if (hour < 0) return month > 0 ? 'tired' : 'sad'
  return month > 0 ? 'happy' : month < 0 ? 'sad' : 'calm'
}

export const paint = {
  sun: '#ffc62e',
  shade: '#f2a516',
  face: '#ffe08a',
  line: '#3b2412',
  cheek: '#ff8f70',
  tongue: '#f0624d',
  lanyard: '#0f7a52',
  card: '#ffffff',
  slipper: '#8b4fc0',
  sweat: '#7fd4f5',
}

const line = {
  fill: 'none',
  stroke: paint.line,
  strokeWidth: 5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** Eight rays. The thick outline in the same colour is what rounds the tips. */
const rays = Array.from({ length: 16 }, (_, i) => {
  const angle = (i * Math.PI) / 8
  const reach = i % 2 ? 64 : 99
  return `${(120 + reach * Math.sin(angle)).toFixed(1)},${(108 - reach * Math.cos(angle)).toFixed(1)}`
}).join(' ')

export const Rays = () => (
  <polygon
    points={rays}
    fill={paint.sun}
    stroke={paint.sun}
    strokeWidth="15"
    strokeLinejoin="round"
  />
)

/** The clock: a pale dial with marks at 12, 3, 6 and 9. */
export const Dial = () => (
  <>
    <circle cx="120" cy="108" r="65" fill={paint.shade} />
    <circle cx="120" cy="108" r="60" fill={paint.face} />
    <path
      d="M120 54v7M120 155v7M66 108h7M167 108h7"
      fill="none"
      stroke={paint.shade}
      strokeWidth="6"
      strokeLinecap="round"
    />
  </>
)

const Eye = ({ x, y = 104 }: { x: number; y?: number }) => (
  <>
    <ellipse cx={x} cy={y} rx="10.5" ry="13.5" fill={paint.line} />
    <circle cx={x + 3.5} cy={y - 5.5} r="4.2" fill="#fff" />
    <circle cx={x - 3.5} cy={y + 5} r="2" fill="#fff" />
  </>
)
const OpenEyes = () => (
  <>
    <Eye x={95} />
    <Eye x={145} />
  </>
)

/** Eyes, brows and mouth for each mood. */
const faces: Record<Mood, ReactNode> = {
  excited: (
    <>
      <path {...line} strokeWidth="6" d="M84 106q11-15 22 0M134 106q11-15 22 0" />
      <path d="M102 121h36q-2 24-18 24t-18-24z" fill={paint.line} />
      <path d="M109 138q11-9 22 0-5 7-11 7t-11-7z" fill={paint.tongue} />
    </>
  ),
  happy: (
    <>
      <OpenEyes />
      <path {...line} d="M86 82q8-6 16-3M138 79q8-3 16 3" />
      <path {...line} d="M107 125q13 13 26 0" />
    </>
  ),
  calm: (
    <>
      <OpenEyes />
      <path {...line} d="M111 128q9 5 18 0" />
    </>
  ),
  tired: (
    <>
      {/* Heavy eyelids, bags under the eyes and a drop of sweat. */}
      <OpenEyes />
      <path d="M82 104V88h26v16zM132 104V88h26v16z" fill={paint.face} />
      <path {...line} d="M83 104h24M133 104h24" />
      <path {...line} strokeWidth="3.5" d="M88 123q7 4 14 0M138 123q7 4 14 0" />
      <path {...line} d="M108 137q6-7 12-2t12-2" />
      <path d="M168 66q11 14 0 20-11-6 0-20z" fill={paint.sweat} />
    </>
  ),
  sad: (
    <>
      <OpenEyes />
      <path {...line} d="M84 86q9-1 17-8M139 78q8 7 17 8" />
      <path {...line} d="M109 135q11-10 22 0" />
    </>
  ),
  puzzled: (
    <>
      <OpenEyes />
      <path {...line} d="M85 83h16M138 76q9-6 17 1" />
      <path {...line} d="M112 132l16-5" />
    </>
  ),
}

export const Face = ({ mood }: { mood: Mood }) => (
  <>
    <g fill={paint.cheek}>
      <ellipse cx="78" cy="124" rx="9" ry="6.5" />
      <ellipse cx="162" cy="124" rx="9" ry="6.5" />
    </g>
    {faces[mood]}
  </>
)

export const Body = () => (
  <>
    <g fill={paint.slipper}>
      <ellipse cx="97" cy="289" rx="23" ry="8" />
      <ellipse cx="143" cy="289" rx="23" ry="8" />
    </g>
    <path
      d="M104 172h32q24 6 26 34 4 44-2 76-1 6-7 6h-22q-6 0-6-6l-2-16q-3-5-6 0l-2 16q0 6-6 6H87q-6 0-7-6-6-32-2-76 2-28 26-34z"
      fill={paint.sun}
    />
    <path
      d="M83 283q14-15 28 0M129 283q14-15 28 0"
      fill="none"
      stroke={paint.slipper}
      strokeWidth="5"
      strokeLinecap="round"
    />
  </>
)

/** An office ID. The clock on the card is the logo in small. */
export const Lanyard = () => (
  <>
    <path
      d="M91 186l29 34 29-34"
      fill="none"
      stroke={paint.lanyard}
      strokeWidth="7"
      strokeLinejoin="round"
    />
    <rect
      x="104"
      y="217"
      width="32"
      height="37"
      rx="6"
      fill={paint.card}
      stroke={paint.lanyard}
      strokeWidth="3.5"
    />
    <circle cx="120" cy="236" r="10" fill={paint.sun} />
    <path {...line} strokeWidth="3" d="M120 230v6l4 3" />
  </>
)

/** Where each hand goes, from the shoulder. */
const arms: Record<Mood, string> = {
  excited: 'M80 205Q44 200 26 166M160 205q36-5 54-39',
  happy: 'M80 206Q58 222 54 244M160 205q36-5 52-34',
  calm: 'M80 206Q58 222 54 246M160 206q22 16 26 40',
  tired: 'M80 208q-16 22-17 50M160 208q16 22 17 50',
  sad: 'M82 208q-24 34 18 44M158 208q24 34-18 44',
  puzzled: 'M80 206Q58 222 54 246M160 208q34 2 22-38',
}
export const Arms = ({ mood }: { mood: Mood }) => (
  <>
    {/* Worried hands meet in front of the body, so they need an edge. */}
    {mood === 'sad' && (
      <path d={arms.sad} fill="none" stroke={paint.shade} strokeWidth="30" strokeLinecap="round" />
    )}
    <path
      d={arms[mood]}
      fill="none"
      stroke={paint.sun}
      strokeWidth="25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

/** Small extras around the head. They only repeat what the face already says. */
const Extras = ({ mood }: { mood: Mood }) =>
  mood === 'excited' ? (
    <path
      d="M16 128v18M7 137h18M224 128v18M215 137h18"
      stroke={paint.cheek}
      strokeWidth="6"
      strokeLinecap="round"
    />
  ) : null

/** Sulit from head to slippers, to place inside any drawing. 240 wide and 300 tall. */
export function Figure({ mood }: { mood: Mood }) {
  // The head droops when tired and tilts when puzzled.
  const head =
    mood === 'tired'
      ? 'rotate(-7 120 180) translate(0 7)'
      : mood === 'puzzled'
        ? 'rotate(8 120 180)'
        : undefined
  return (
    <>
      <Body />
      <Lanyard />
      <g transform={head}>
        <Rays />
        <Dial />
        <Face mood={mood} />
      </g>
      <Arms mood={mood} />
      <Extras mood={mood} />
    </>
  )
}
