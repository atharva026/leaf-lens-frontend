import { LegalPage } from '@/components/legal-page'
import { legalDocuments } from '@/constants/legal'

export const metadata = {
  title: 'Terms & Conditions | LeafLens',
  description: 'Read the terms for using LeafLens crop analysis.'
}

export default function TermsPage() {
  return <LegalPage document={legalDocuments.terms} />
}