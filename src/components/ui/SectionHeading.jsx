import Reveal from './Reveal.jsx'

/** Page header: small gold eyebrow, large serif title, optional lead text. */
export default function SectionHeading({ eyebrow, title, lead, as: Tag = 'h1' }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className="text-4xl font-semibold leading-tight text-ivory sm:text-6xl">{title}</Tag>
      <div className="gold-rule mt-6 w-40" aria-hidden="true" />
      {lead && <p className="mt-6 text-lg leading-relaxed text-ivory/75">{lead}</p>}
    </Reveal>
  )
}
