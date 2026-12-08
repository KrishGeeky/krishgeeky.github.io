import { Section } from '../Section'
import { TestBoard } from './TestBoard'

/** What gets tested, laid out like the report from a test run. */
export function Testing() {
  return (
    <Section id="testing" title="What I test." dim="Four platforms, one test run.">
      <TestBoard />
    </Section>
  )
}
