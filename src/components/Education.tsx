import { education } from '../data/education'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'
import TimelineList from './TimelineList'

export default function Education() {
  return (
    <section id="education" className="bg-mist pb-24 md:pb-32">
      <div className="gutter">
        <Reveal>
          <p className="eyebrow">(04) Education</p>
        </Reveal>
        <SplitHeading
          text="Where I’ve been learning."
          className="section-title mt-8 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.06]"
        />
        <TimelineList items={education} />
      </div>
    </section>
  )
}
