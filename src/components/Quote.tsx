import { createSignal, onCleanup, onMount } from 'solid-js';
import { QUOTES } from '../data/quotes';

const TICK_MS = 8200;

export function Quote() {
  const [idx, setIdx] = createSignal(0);

  onMount(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % QUOTES.length);
    }, TICK_MS);
    onCleanup(() => clearInterval(t));
  });

  const current = () => QUOTES[idx()];

  return (
    <figure class="mx-auto max-w-[42ch] text-center px-6 py-24">
      <blockquote class="epigraph fade-in" data-key={idx()}>
        <span class="text-dim">「</span>
        {current().body}
        <span class="text-dim">」</span>
      </blockquote>
      <figcaption class="mt-6 caps">{current().attr}</figcaption>
    </figure>
  );
}
