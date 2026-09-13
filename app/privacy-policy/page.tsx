import { LegalPage } from '@/components/legal-page'
import { legalDocuments } from '@/constants/legal'

export const metadata = {
  title: 'Privacy Policy | LeafLens',
  description: 'Learn how LeafLens handles images, API keys, and analysis requests.'
}

export default function PrivacyPolicyPage() {
  return <LegalPage document={legalDocuments.privacy} />
}