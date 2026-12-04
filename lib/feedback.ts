import feedback from '@/data/feedback.json';
import { GITHUB_URL } from '@/config/site';

export type Rueckmeldung = {
  geraet: string;
  os: string;
  chip: string;
  ram: string;
  vram: string;
  ergebnis: 'laeuft' | 'langsam' | 'laeuft-nicht';
  tokensProSekunde: string;
  kommentar: string;
  datum: string;
};

const alle = feedback as unknown as Record<string, Rueckmeldung[]>;

// Rückmeldungen kommen aus data/feedback.json. Die Datei ist absichtlich
// getrennt von den Stack-Daten: Meldungen ändern sich, Modelle nicht.
export function feedbackFor(stack: string): Rueckmeldung[] {
  return alle[stack] ?? [];
}

export function feedbackCount(): number {
  return Object.values(alle).reduce((sum, list) => sum + list.length, 0);
}

// Vorausgefülltes Issue in der GitHub-Organisation aus config/site.ts.
export function issueUrl(stack: string, stackTitel: string) {
  const body = [
    `Stack: ${stack} (${stackTitel})`,
    'OS: ',
    'Device / chip: ',
    'RAM: ',
    'VRAM: ',
    'Result: runs / runs slowly / does not run',
    'Tokens per second: ',
    'Comment: ',
  ].join('\n');
  const params = new URLSearchParams({
    template: 'runs-on-my-device.yml',
    title: `[Run] ${stack}`,
    labels: 'run-report',
    body,
  });
  return `${GITHUB_URL}/issues/new?${params.toString()}`;
}
