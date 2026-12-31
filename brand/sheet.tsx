/** The Sulit character sheet. `npm run brand` turns it into a PDF in docs/. */
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/baloo-2/index.css'
import './sheet.css'
import { Scene } from '../src/ui/scenes/Scene'
import {
  Arms,
  Body,
  Dial,
  Face,
  Lanyard,
  moods,
  paint,
  Rays,
  Figure,
  type Mood,
} from '../src/ui/scenes/Sulit'

const Art = ({ children, box = '0 0 240 300' }: { children: ReactNode; box?: string }) => (
  <svg viewBox={box}>{children}</svg>
)
const Item = ({ name, children }: { name: string; children: ReactNode }) => (
  <figure>
    {children}
    <figcaption>{name}</figcaption>
  </figure>
)

const Sulit = ({ mood }: { mood: Mood }) => (
  <Art>
    <Figure mood={mood} />
  </Art>
)

const slim = (amount: number) => `translate(${120 * (1 - amount)} 0) scale(${amount} 1)`

const Front = () => <Sulit mood="happy" />
const ThreeQuarter = () => (
  <Art>
    <g transform={slim(0.9)}>
      <Body />
      <g transform="translate(9 0)">
        <Lanyard />
      </g>
    </g>
    {/* The far edge of the head shows how thick it is. */}
    <g transform={`translate(-9 0) ${slim(0.88)}`} style={{ filter: 'brightness(0.93)' }}>
      <Rays />
    </g>
    <g transform={`translate(4 0) ${slim(0.88)}`}>
      <Rays />
      <Dial />
      <g transform="translate(6 0)">
        <Face mood="happy" />
      </g>
    </g>
    <path
      d="M84 206q-18 16-20 40M154 206q16 16 16 40"
      fill="none"
      stroke={paint.sun}
      strokeWidth="25"
      strokeLinecap="round"
    />
  </Art>
)
const Side = () => (
  <Art>
    <ellipse cx="124" cy="289" rx="27" ry="8" fill={paint.slipper} />
    <path
      d="M106 172h28q18 8 18 34 4 44 0 76-1 6-7 6h-36q-7 0-8-6-5-40-2-76 1-26 7-34z"
      fill={paint.sun}
    />
    <path
      d="M122 283q8-14 22-4"
      fill="none"
      stroke={paint.slipper}
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path d="M104 184q20 24 42 34" fill="none" stroke={paint.lanyard} strokeWidth="7" />
    <rect
      x="143"
      y="215"
      width="8"
      height="37"
      rx="3"
      fill={paint.card}
      stroke={paint.lanyard}
      strokeWidth="3"
    />
    <g transform={slim(0.46)}>
      <Rays />
    </g>
    {/* The dial seen from its edge. */}
    <path d="M124 44q62 64 0 128z" fill={paint.shade} />
    <path d="M126 49q50 59 0 118z" fill={paint.face} />
    <ellipse cx="143" cy="103" rx="5" ry="13" fill={paint.line} />
    <circle cx="144.5" cy="98" r="2.6" fill="#fff" />
    <ellipse cx="133" cy="124" rx="6" ry="6" fill={paint.cheek} />
    <path
      d="M141 131q5 0 6-5"
      fill="none"
      stroke={paint.line}
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M120 208q4 20 2 38"
      fill="none"
      stroke={paint.shade}
      strokeWidth="29"
      strokeLinecap="round"
    />
    <path
      d="M120 208q4 20 2 38"
      fill="none"
      stroke={paint.sun}
      strokeWidth="25"
      strokeLinecap="round"
    />
  </Art>
)
const Back = () => (
  <Art>
    <Body />
    <Arms mood="calm" />
    <path d="M87 184q33 76 66 0" fill="none" stroke={paint.lanyard} strokeWidth="7" />
    <Rays />
    <circle cx="120" cy="108" r="67" fill="none" stroke={paint.shade} strokeWidth="4" />
  </Art>
)

const colours = [
  ['Sun gold', paint.sun],
  ['Shade', paint.shade],
  ['Dial', paint.face],
  ['Cheeks', paint.cheek],
  ['Lines', paint.line],
  ['Lanyard jade', paint.lanyard],
  ['Slipper ube', paint.slipper],
]
const appColours = [
  ['Jade', '#0b5a40'],
  ['Deep jade', '#084a34'],
  ['Mint', '#e3f6ea'],
  ['Ube', '#63308c'],
  ['Lilac', '#f3eafb'],
  ['Gold', '#ffc62e'],
  ['Ink', '#12322a'],
]
const Swatches = ({ list }: { list: string[][] }) => (
  <div className="swatches">
    {list.map(([name, hex]) => (
      <Item name={name ?? ''} key={name}>
        <span className="dot" style={{ background: hex }} />
        <small>{hex}</small>
      </Item>
    ))}
  </div>
)

const meaning = {
  excited: ['Excited', 'More money, more per hour'],
  happy: ['Happy', 'Better for each hour'],
  calm: ['Calm', 'Both jobs are the same'],
  tired: ['Tired', 'More money, less per hour'],
  sad: ['Worried', 'The offer pays less'],
  puzzled: ['Puzzled', 'A number needs fixing'],
}

const places = {
  remote: 'Remote: at home',
  hybrid: 'Hybrid: in between',
  onsite: 'Onsite: by jeepney',
}

const Wordmark = ({ onDark = false }) => (
  <div className={onDark ? 'logo logo-dark' : 'logo'}>
    <img src="/icon.svg" alt="" />
    <span>Worth My Time PH</span>
  </div>
)

const root = document.getElementById('root')
if (!root) throw new Error('The page has no root')
createRoot(root).render(
  <>
    <section className="page">
      <header>
        <h1>Sulit</h1>
        <p>
          The mascot of Worth My Time PH. A little sun with eight rays, like the one on the
          Philippine flag, and a clock for a face.
        </p>
      </header>
      <h2>Views</h2>
      <div className="row four">
        <Item name="Front">
          <Front />
        </Item>
        <Item name="Three-quarter">
          <ThreeQuarter />
        </Item>
        <Item name="Side">
          <Side />
        </Item>
        <Item name="Back">
          <Back />
        </Item>
      </div>
      <h2>Details</h2>
      <div className="row four details">
        <Item name="Head: sun and clock">
          <Art box="8 -4 224 224">
            <Rays />
            <Dial />
            <Face mood="happy" />
          </Art>
        </Item>
        <Item name="Face">
          <Art box="50 40 140 140">
            <Face mood="happy" />
          </Art>
        </Item>
        <Item name="Office ID: work">
          <Art box="80 180 80 80">
            <Lanyard />
          </Art>
        </Item>
        <Item name="Tsinelas: home">
          <Art box="66 232 108 68">
            <Body />
          </Art>
        </Item>
      </div>
      <h2>Mascot colors</h2>
      <Swatches list={colours} />
      <h2>Shape</h2>
      <div className="row four shape">
        <Sulit mood="calm" />
        <Sulit mood="excited" />
        <Sulit mood="tired" />
        <Side />
      </div>
    </section>

    <section className="page">
      <h2>Expressions, and when the app shows them</h2>
      <div className="row three">
        {moods.map((mood) => (
          <Item name={meaning[mood][0] ?? ''} key={mood}>
            <Sulit mood={mood} />
            <small>{meaning[mood][1]}</small>
          </Item>
        ))}
      </div>
    </section>

    <section className="page">
      <div className="split">
        <div>
          <h2>Logo</h2>
          <Wordmark />
          <Wordmark onDark />
          <p>
            Keep space around the logo equal to half the height of the icon. Do not stretch it,
            recolor it or put it on a busy photo.
          </p>
        </div>
        <div>
          <h2>App colors</h2>
          <Swatches list={appColours} />
        </div>
      </div>
      <h2>In the app, by where the new job is</h2>
      <div className="row two">
        {(['remote', 'hybrid', 'onsite'] as const).map((mode, i) => {
          const mood = (['excited', 'happy', 'tired'] as const)[i] ?? 'calm'
          const sign = ['SULIT!', 'SULIT', 'TIRING'][i] ?? ''
          return ['light', 'dark'].map((theme) => (
            <Item name={`${places[mode]}, ${theme}`} key={mode + theme}>
              <span className={`frame frame-${theme}`}>
                <Scene mode={mode} mood={mood} sign={sign} />
              </span>
            </Item>
          ))
        })}
      </div>
      <p className="version">
        Version 1.1.0, 31 December 2026. Adds the scenes for remote, hybrid and onsite work, and
        clearer poses. Version 1.0.0 was the first.
      </p>
    </section>
  </>
)
