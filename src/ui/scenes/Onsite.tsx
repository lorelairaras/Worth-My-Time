import { Dial, Face, paint, Rays } from '../Sulit'
import { Sign, type SceneProps } from './Sign'

const colours = {
  body: '#f4f7f5',
  trim: '#aebfb7',
  inside: '#1d2f3f',
  red: '#e2382d',
  yellow: '#ffc62e',
  blue: '#2563c9',
  tyre: '#1b2327',
}

/** A wheel that is also a clock. */
const Wheel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 176)`}>
    <circle r="28" fill={colours.tyre} />
    <circle r="19" fill={paint.face} />
    <path
      d="M0-15v3M0 12v3M-15 0h3M12 0h3"
      stroke={paint.shade}
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M0-10V0l7 4"
      fill="none"
      stroke={paint.line}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
)

/** Sulit drives a jeepney to work. The sign is its route board. */
export function Onsite({ mood, sign }: SceneProps) {
  return (
    <>
      {/* Headlights, shown in the dark theme only. */}
      <g className="at-night" fill={colours.yellow}>
        <path d="M474 136l26-20q7 20 0 40z" opacity="0.35" />
        <path d="M474 136l15-12q5 12 0 24z" opacity="0.5" />
      </g>
      <g className="scene-moves">
        {/* Roof, open windows and windshield. The back is open, with a rail and a step. */}
        <path d="M36 54h302l26 62H36z" fill={colours.inside} />
        <path
          d="M36 54v62M100 54v62M172 54v62M244 54v62M338 54l26 62"
          stroke={colours.body}
          strokeWidth="8"
        />
        <rect x="22" y="44" width="328" height="15" rx="7.5" fill={colours.red} />
        <path d="M10 170h34" stroke={colours.trim} strokeWidth="8" strokeLinecap="round" />

        {/* The driver sits behind the door, so the body is drawn after. */}
        <g transform="translate(236 30) scale(0.47)">
          <Rays />
          <Dial />
          <Face mood={mood} />
        </g>

        {/* Body and long hood */}
        <path d="M32 110h334l88 6q18 2 18 18v30q0 8-8 8H40q-8 0-8-8z" fill={colours.body} />
        <path d="M32 128h428v11H32z" fill={colours.red} />
        <path d="M32 139h428v7H32z" fill={colours.yellow} />
        <path d="M32 146h428v11H32z" fill={colours.blue} />
        <path d="M250 112v58M366 112v58" stroke={colours.trim} strokeWidth="3" />
        <path d="M352 172a40 40 0 0 1 80 0z" fill={colours.red} />
        {/* Grille, headlight, bumper and hood ornament */}
        <rect x="458" y="120" width="16" height="44" rx="4" fill={colours.trim} />
        <path d="M463 125v34M469 125v34" stroke={colours.inside} strokeWidth="2.5" />
        <circle cx="450" cy="134" r="10" fill={paint.face} stroke={colours.trim} strokeWidth="3" />
        <rect x="446" y="168" width="40" height="9" rx="4.5" fill={colours.trim} />
        <path
          d="M414 111l5-15 5 15M408 98h22"
          fill="none"
          stroke={colours.yellow}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Route board */}
        <path d="M66 46V36M236 46V36" stroke={colours.trim} strokeWidth="6" />
        <Sign x={34} y={3}>
          {sign}
        </Sign>
      </g>
      <Wheel x={112} />
      <Wheel x={392} />
    </>
  )
}
