import Link from 'next/link';
export default function Logo({large = false}: {large?: boolean}) {
  return <Link href="/" className={`logo ${large ? 'logo-large' : ''}`} aria-label="Dreamrun – zur Startseite"><span className="logo-mark" aria-hidden="true">:D</span><span className="logo-rest">reamrun</span></Link>;
}
