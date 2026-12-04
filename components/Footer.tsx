import Link from 'next/link';
import { FEATURE_ACCOUNTS } from '@/config/site';
import Logo from './Logo';
import { Translation as T } from './Language';
import { tr } from '@/lib/i18n';

export default function Footer() {return <footer className="footer"><div className="container footer-grid"><div><Logo/><p><T {...tr('footer.tagline')}/></p></div><div><b><T {...tr('footer.discover')}/></b><Link href="/stacks"><T {...tr('footer.allStacks')}/></Link><Link href="/bibliotheken"><T {...tr('footer.libraries')}/></Link><Link href="/hardware-check"><T {...tr('footer.hardwareCheck')}/></Link><Link href="/downloads">Downloads</Link></div><div><b><T {...tr('footer.contribute')}/></b><Link href="/werkstatt"><T {...tr('footer.workshop')}/></Link><Link href="/einreichen"><T {...tr('footer.submit')}/></Link><Link href="/community">Community</Link>{FEATURE_ACCOUNTS && <Link href="/profil/"><T {...tr('footer.profile')}/></Link>}</div><div><b><T {...tr('footer.legal')}/></b><Link href="/impressum"><T {...tr('footer.imprint')}/></Link><Link href="/nutzungsbedingungen"><T {...tr('footer.terms')}/></Link><Link href="/datenschutz"><T {...tr('footer.privacy')}/></Link></div></div><div className="container footer-bottom"><span>© Dreamrun · <T {...tr('footer.rights')}/></span><span><T {...tr('footer.local')}/></span></div></footer>}
