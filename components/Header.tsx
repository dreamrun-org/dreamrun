import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FEATURE_ACCOUNTS } from '@/config/site';
import Logo from './Logo';
import { LanguageSwitch, Translation as T } from './Language';
import { tr } from '@/lib/i18n';

export default function Header() {
  return <header className="header"><div className="nav-wrap"><Logo/><nav aria-label="Main navigation / Hauptnavigation" className="nav-links"><Link href="/stacks">Stacks</Link><Link href="/bibliotheken"><T {...tr('nav.libraries')}/></Link><Link href="/werkstatt"><T {...tr('nav.workshop')}/></Link><Link href="/downloads">Downloads</Link><Link href="/community">Community</Link>{FEATURE_ACCOUNTS && <Link href="/profil/"><T {...tr('nav.profile')}/></Link>}</nav><div className="header-actions"><LanguageSwitch/><Link className="nav-cta" href="/einreichen"><T {...tr('nav.submit')}/> <ArrowUpRight size={15}/></Link></div><details className="mobile-menu"><summary><T {...tr('nav.menu')}/> <span>☰</span></summary><nav aria-label="Mobile navigation"><Link href="/stacks">Stacks</Link><Link href="/bibliotheken"><T {...tr('nav.libraries')}/></Link><Link href="/werkstatt"><T {...tr('nav.workshop')}/></Link><Link href="/downloads">Downloads</Link><Link href="/community">Community</Link>{FEATURE_ACCOUNTS && <Link href="/profil/"><T {...tr('nav.profile')}/></Link>}<Link href="/hardware-check"><T {...tr('nav.hardwareCheck')}/></Link><Link href="/einreichen"><T {...tr('nav.submit')}/></Link></nav></details></div></header>;
}
