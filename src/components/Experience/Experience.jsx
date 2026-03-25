import Section from '../Section/Section'
import AnimateReveal from '../AnimateReveal/AnimateReveal'
import { experience } from '../../data/content'
import './Experience.css'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="timeline-list">
        {experience.map((item, idx) => (
          <AnimateReveal key={item.title + idx} as="article" className="experience-item card animate-item">
            <h3>{item.title}</h3>
            <p className="exp-meta">{item.org} <span>/ {item.period}</span></p>
            <ul>
              {item.points.map((point, pIdx) => (
                <li key={pIdx}>{point}</li>
              ))}
            </ul>
            <div className="exp-tags">
              {item.tags.map((tag) => (
                <span key={tag} className="tag exp-tag">{tag}</span>
              ))}
            </div>
          </AnimateReveal>
        ))}
      </div>
    </Section>
  )
}
