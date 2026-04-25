import { createSignal, onCleanup, onMount } from 'solid-js';
import { SUSHI } from '../data/sushi';

const TICK_MS = 5400;

export function NowPassing() {
  const [idx, setIdx] = createSignal(0);
  const [tick, setTick] = createSignal(0);

  onMount(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % SUSHI.length);
      setTick((n) => n + 1);
    }, TICK_MS);
    onCleanup(() => clearInterval(t));
  });

  const current = () => SUSHI[idx()];
  const padded = (n: number) => String(n + 1).padStart(2, '0');

  return (
    <section class="grid place-items-center text-center px-6 py-20">
      <div class="caps mb-6 cursor">now passing</div>

      <div class="text-dim font-mono text-xs mb-3" data-tick={tick()}>
        no.{padded(idx())} / {padded(SUSHI.length - 1)}
      </div>

      <h2 class="font-mincho text-5xl sm:text-6xl tracking-[0.4em] mb-2 fade-in">
        {current().kanji}
      </h2>

      <div class="font-mono text-xs text-dim tracking-[0.4em] mb-6 fade-in delay-1">
        {current().romaji}
      </div>

      <p class="haiku max-w-[36ch] fade-in delay-2">
        {current().haiku}
      </p>
    </section>
  );
}
