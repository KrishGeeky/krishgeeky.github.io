import { Field } from './Field'

/**
 * The page background: three slow drifting glows, a field of dots that reacts
 * to the cursor, and a soft light that follows the cursor around.
 */
export function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <div className="aurora__blobs" data-aurora>
        <div className="aurora__blob aurora__blob--a" />
        <div className="aurora__blob aurora__blob--b" />
        <div className="aurora__blob aurora__blob--c" />
      </div>
      <div className="aurora__cursor" data-cursor-glow />
      <Field />
      <div className="aurora__noise" />
    </div>
  )
}
