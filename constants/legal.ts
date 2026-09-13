export interface LegalSection {
  heading: string
  paragraphs: string[]
}

export interface LegalDocument {
  eyebrow: string
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}

export const legalDocuments = {
  privacy: {
    eyebrow: 'LeafLens / Privacy',
    title: 'Privacy, kept clear.',
    intro: 'LeafLens is designed to help you inspect a crop without building a profile of you or your farm.',
    updated: 'September 13, 2026',
    sections: [
      { heading: 'What LeafLens receives', paragraphs: ['When you analyze a crop, LeafLens receives the image you choose, the AI provider and model you select, and the API key you provide for that request. We do not require an account, name, email address, or location.', 'Your browser may also send standard technical information needed to deliver the request, such as your IP address and request metadata. This information may be processed by our hosting and security providers.'] },
      { heading: 'What we do with it', paragraphs: ['LeafLens relays your image and request details to the AI provider you select so it can return an assessment. Your API key is used for that request only and is not stored by LeafLens.', 'LeafLens does not use uploaded images to create a user profile, sell personal information, or build a training dataset. Results are returned to your browser for the current session.'] },
      { heading: 'Retention and third parties', paragraphs: ['LeafLens does not intentionally store uploaded images, API keys, or analysis history. Your selected AI provider may process or retain request data under its own privacy policy and settings, so review that provider’s terms before using your key.', 'The app may use hosting, analytics, and security services to operate reliably. Those services receive only the information necessary for their specific function.'] },
      { heading: 'Your choices', paragraphs: ['You can stop using LeafLens at any time and clear your browser data. Do not upload images or enter API keys that you are not authorized to use. For questions about this policy, contact the LeafLens project owner through the project repository.'] },
      { heading: 'Changes to this policy', paragraphs: ['We may update this policy when the product or its data handling changes. The date at the top of this page indicates when it was last updated.'] }
    ]
  },
  terms: {
    eyebrow: 'LeafLens / Terms',
    title: 'Use it thoughtfully.',
    intro: 'These terms explain the ground rules for using LeafLens and the limits of an AI-assisted crop assessment.',
    updated: 'September 13, 2026',
    sections: [
      { heading: 'The service', paragraphs: ['LeafLens provides an interface that sends a crop image to an AI provider you select and presents the provider’s response. The service is provided for informational and educational use, without an account or guarantee of availability.', 'You are responsible for supplying a valid API key, selecting a provider you trust, and paying any provider charges associated with your requests.'] },
      { heading: 'Not professional advice', paragraphs: ['LeafLens results are AI-generated guidance, not a diagnosis, prescription, or substitute for a local agronomist, plant pathologist, veterinarian, or other qualified professional. AI can be wrong, incomplete, or unable to identify an issue from a photograph.', 'Verify important decisions with a qualified local expert and follow the label, safety instructions, and applicable law for any treatment you use.'] },
      { heading: 'Acceptable use', paragraphs: ['You agree to use LeafLens lawfully and only with images, API keys, and other information you have permission to submit. Do not attempt to disrupt the service, bypass usage limits, access another person’s credentials, or use the service to make decisions where an error could cause serious harm without appropriate professional review.'] },
      { heading: 'Third-party providers', paragraphs: ['AI providers, hosting providers, and other linked services are operated by third parties. Their availability, output, pricing, and data practices are outside LeafLens’s control and are governed by their own terms.'] },
      { heading: 'Disclaimer and changes', paragraphs: ['LeafLens is provided on an “as is” and “as available” basis. To the extent permitted by law, LeafLens is not responsible for crop loss, treatment decisions, provider charges, or other damages resulting from use of or reliance on the service.', 'We may change or discontinue features and update these terms as the product evolves. Continued use after an update means you accept the revised terms.'] }
    ]
  }
} satisfies Record<string, LegalDocument>