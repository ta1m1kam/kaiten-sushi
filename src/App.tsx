import { Belt } from './components/Belt';
import { NowPassing } from './components/NowPassing';
import { Quote } from './components/Quote';

export function App() {
  return (
    <div class="min-h-screen flex flex-col">
      <header class="px-6 pt-10 sm:pt-14">
        <div class="caps cursor fade-in">$ kaiten-sushi --rotate</div>
      </header>

      <section class="px-6 pt-20 sm:pt-28 pb-10 grid place-items-center text-center">
        <div class="rule w-12 mb-10 fade-in" />
        <p class="epigraph max-w-[34ch] fade-in delay-1">
          ゆく河の流れは絶えずして、
          <br />
          しかももとの水にあらず。
        </p>
        <div class="caps mt-6 fade-in delay-2">— 鴨長明『方丈記』</div>

        <h1 class="monogram mt-20 fade-in delay-3">回 転 寿 司</h1>
        <div class="caps mt-6 fade-in delay-4">kaiten · sushi · 2026</div>
        <div class="rule w-12 mt-10 fade-in delay-4" />
      </section>

      <main class="flex-1">
        <Belt />
        <NowPassing />
        <div class="rule w-px h-16 mx-auto" />
        <Belt />
        <Quote />
      </main>

      <footer class="px-6 py-12 border-t border-ink/10 text-center">
        <div class="caps mb-3">epilogue</div>
        <p class="haiku max-w-[36ch] mx-auto">
          皿は回り、ネタは流れ、客はやがて帰る。
          <br />
          残るのは、塩のあと。
        </p>
        <div class="caps mt-8">
          <a
            href="https://github.com/ta1m1kam/kaiten-sushi"
            class="hover:text-ink underline-offset-4 hover:underline"
          >
            github.com / ta1m1kam / kaiten-sushi
          </a>
        </div>
      </footer>
    </div>
  );
}
