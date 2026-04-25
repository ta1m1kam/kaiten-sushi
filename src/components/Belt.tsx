import { SUSHI } from '../data/sushi';

const GAP = '   '; // 3-space gap between plates

function composeBelt(arts: string[][]): string {
  const lines = arts[0]?.length ?? 0;
  const rows: string[] = [];
  for (let li = 0; li < lines; li++) {
    rows.push(arts.map((a) => a[li]).join(GAP));
  }
  return rows.join('\n');
}

export function Belt() {
  // duplicate for seamless infinite scroll (translateX -50%)
  const cycle = [...SUSHI, ...SUSHI];
  const ascii = composeBelt(cycle.map((s) => s.art));

  return (
    <div class="belt" aria-hidden="true">
      <div class="belt-fade-l" />
      <div class="belt-fade-r" />
      <pre class="belt-track">{ascii}</pre>
    </div>
  );
}
