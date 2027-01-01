/** The picture shown with a shared link. `npm run preview-picture` saves it in public/. */
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/baloo-2/index.css'
import './preview.css'
import { en } from '../src/text/en'
import { Scene } from '../src/ui/scenes/Scene'

const root = document.getElementById('root')
if (root)
  createRoot(root).render(
    <div className="card">
      <p className="name">Worth My Time PH</p>
      <h1>{en.intro.question}</h1>
      <Scene mode="hybrid" mood="happy" sign={en.signs.happy} />
    </div>
  )
