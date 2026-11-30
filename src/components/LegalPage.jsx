import { Link } from 'react-router-dom'
import Hero from './Hero.jsx'

export default function LegalPage({ title, updated, sections }) {
  return (
    <>
      <Hero height={300} position="center top">
        <p className="text-[12px] leading-4 lg:absolute lg:left-[66px] lg:top-[27px]"><Link to="/">Home</Link> &nbsp;/&nbsp; {title}</p>
        <h1 className="text-[32px] leading-[38px] sm:text-[40px] sm:leading-[48px] lg:absolute lg:left-[66px] lg:top-[120px]">{title}</h1>
      </Hero>

      <section className="bg-paper">
        <div className="mx-auto max-w-[860px] px-5 py-14 lg:px-[66px]">
          <p className="text-[14px] leading-[22px] text-muted">Last updated: {updated}</p>
          <div className="mt-10 space-y-10">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="text-[24px] leading-[32px]">{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 text-[15px] leading-[24px] text-ink/90">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-[15px] leading-[24px] text-ink/90">
                    {s.list.map((li, i) => <li key={i}>{li}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <p className="mt-12 border-t border-line pt-6 text-[13px] leading-[20px] text-muted">
            Questions about this document? Contact us at <a href="mailto:info@mohavi.group" className="underline">info@mohavi.group</a> or via our <Link to="/contact" className="underline">Contact page</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
