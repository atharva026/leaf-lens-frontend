import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { LegalDocument } from '@/constants/legal'

interface LegalPageProps {
  readonly document: LegalDocument
}

export function LegalPage({ document }: LegalPageProps) {
  return (
    <main className="legal-page">
      <Link className="legal-back" href="/">
        <ArrowLeft size={16} /> Back to LeafLens
      </Link>
      <header className="legal-heading">
        <span className="eyebrow"><Image src="/images/logo.webp" alt="" width={24} height={24} /> {document.eyebrow}</span>
        <h1>{document.title}</h1>
        <p>{document.intro}</p>
        <small>Last updated {document.updated}</small>
      </header>
      <div className="legal-content">
        {document.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </div>
    </main>
  )
}