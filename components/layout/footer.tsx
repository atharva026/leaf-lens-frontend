import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return <footer>
    <Link className="logo" href="/">
      <span>
        <Image src="/images/logo.webp" alt="" width={24} height={24} />
      </span>LeafLens
    </Link>
    
    <p>Photos and keys are never stored. AI guidance only confirm with a local agronomist.</p>
    
    <div>
      <Link href="/privacy-policy">Privacy</Link>
      <Link href="/terms">Terms</Link>
      <Link href="https://github.com/atharva026/leaf-lens-frontend" target="_blank" rel="noreferrer">Source</Link>
      <span>© 2026 LeafLens</span>
    </div>
  </footer>
}
