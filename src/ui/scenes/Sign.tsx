import type { Mood } from '../Sulit'

export interface SceneProps {
  mood: Mood
  /** The answer in a word or two. */
  sign: string
}

/** The board that carries the short answer, painted like a jeepney's route sign. */
export const Sign = ({
  x,
  y,
  size = 1,
  children,
}: {
  x: number
  y: number
  size?: number
  children: string
}) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <rect width="234" height="37" rx="8" fill="#ffc62e" stroke="#e2382d" strokeWidth="5" />
    <text className="scene-sign" x="117" y="28" textAnchor="middle" fill="#3b2412">
      {children}
    </text>
  </g>
)
