import { Translation as T } from '@/components/Language';
import HardwareCheck from '@/components/HardwareCheck';
import {katalogStacks} from '@/lib/stacks';

export const metadata = {
  title: 'Hardware-Check',
  description: 'Wähle Gerät und Arbeitsspeicher und sieh, welche lokalen KI-Stacks laut ihren berechneten Anforderungen passen könnten.',
};
export default function Page(){return <T de={<> <div className="container inner-page"><div className="page-heading"><div className="eyebrow muted">FÜR DEINEN RECHNER / HARDWARE-CHECK</div><h1>Läuft das <span>bei mir?</span></h1><p>Wähle dein Gerät und den verfügbaren Speicher. Wir zeigen dir, welche Stacks laut ihren Angaben passen könnten.</p></div><div className="notice"><b>Nur eine Orientierung:</b> Die Speicherwerte sind aus den echten Modellgrößen berechnet, nicht gemessen. Betriebssystem, freier Speicher und weitere Voraussetzungen können eine Rolle spielen.</div><HardwareCheck stacks={katalogStacks}/></div> </>} en={<> <div className="container inner-page"><div className="page-heading"><div className="eyebrow muted">FOR YOUR COMPUTER / HARDWARE CHECK</div><h1>Will it run <span>on my device?</span></h1><p>Select your device and available memory to see which stacks might fit according to their requirements.</p></div><div className="notice"><b>For guidance only:</b> Memory values are computed from the real model sizes, not measured. Your operating system, free disk space and other requirements may also matter.</div><HardwareCheck stacks={katalogStacks}/></div> </>}/>;}
