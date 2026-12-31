import type { ComponentProps } from 'react'

type Look = 'main' | 'light' | 'link'

/** Every button in the app. "light" is for the purple panel; "link" is for small actions. */
export function Button({ look = 'main', ...rest }: { look?: Look } & ComponentProps<'button'>) {
  return <button type="button" {...rest} className={`button button-${look}`} />
}
