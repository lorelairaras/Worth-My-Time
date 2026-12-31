import { Figure, paint } from '../Sulit'
import { Sign, type SceneProps } from './Sign'

const pale = '#f4f7f5'
/** Window panes are lit at night. */
const Panes = ({ d }: { d: string }) => (
  <>
    <path d={d} fill="#5b9ed6" />
    <path className="at-night" d={d} fill={paint.sun} />
  </>
)

/** Sulit walks between home and the office. */
export function Hybrid({ mood, sign }: SceneProps) {
  return (
    <>
      {/* Home */}
      <path d="M24 118h104v86H24z" fill={pale} />
      <path
        d="M12 122l64-54 64 54z"
        fill="#e2382d"
        stroke="#e2382d"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path d="M84 156h28v48H84z" fill={paint.slipper} />
      <Panes d="M38 140h30v28H38z" />

      {/* Office */}
      <path d="M390 66h92v138h-92z" fill={pale} />
      <path d="M390 66h92v12h-92z" fill="#2563c9" />
      <Panes d="M402 90h18v18h-18zM427 90h18v18h-18zM452 90h18v18h-18zM402 118h18v18h-18zM427 118h18v18h-18zM452 118h18v18h-18zM402 146h18v18h-18zM452 146h18v18h-18z" />
      <path d="M425 160h22v44h-22z" fill={paint.lanyard} />

      {/* Signpost */}
      <path d="M340 36v168" stroke="#aebfb7" strokeWidth="8" />
      <Sign x={292} y={8} size={0.86}>
        {sign}
      </Sign>

      <g className="scene-moves">
        <g transform="translate(150 26) scale(0.6)">
          <Figure mood={mood} />
        </g>
      </g>
    </>
  )
}
