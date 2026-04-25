import {
  defineConfig,
  presetUno,
  presetIcons,
  presetTypography,
} from 'unocss';

export default defineConfig({
  presets: [
    presetUno(),
    presetTypography(),
    presetIcons({ scale: 1.1 }),
  ],
  theme: {
    colors: {
      ink: '#ededed',
      paper: '#0b0b0d',
      dim: '#6a6a72',
      brass: '#c9a96e',
    },
    fontFamily: {
      mono: '"JetBrains Mono", "IBM Plex Mono", "Cascadia Code", ui-monospace, monospace',
      mincho:
        '"Yu Mincho", "YuMincho", "Hiragino Mincho ProN", "Noto Serif JP", "ＭＳ 明朝", serif',
    },
  },
  shortcuts: {
    'rule': 'h-px bg-ink/30',
    'caps': 'uppercase tracking-[0.32em] text-[10px] text-dim',
  },
});
