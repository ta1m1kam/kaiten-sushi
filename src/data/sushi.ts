export type Sushi = {
  kanji: string;
  romaji: string;
  haiku: string;
  art: string[]; // exactly 5 lines, fixed-width 9 cols incl. side padding
};

// Each piece is a 5-line ASCII glyph, width 9 columns.
// Padded with leading/trailing space so they align when joined.
export const SUSHI: Sushi[] = [
  {
    kanji: '鮪',
    romaji: 'maguro',
    haiku: '深海の血の色。一瞬で握られ、一瞬で消ゆ。',
    art: [
      '   ___   ',
      '  /   \\  ',
      ' |▓▓▓▓▓| ',
      '  \\===/  ',
      '   ‾‾‾   ',
    ],
  },
  {
    kanji: '鮭',
    romaji: 'sake',
    haiku: '川を遡る記憶。脂は雪のごとく溶ける。',
    art: [
      '   ___   ',
      '  /   \\  ',
      ' |▒▓▒▓▒| ',
      '  \\===/  ',
      '   ‾‾‾   ',
    ],
  },
  {
    kanji: '海老',
    romaji: 'ebi',
    haiku: '甘さは沈黙、殻は記憶の名残。',
    art: [
      '   ___   ',
      '  /   \\  ',
      ' |~∽~∽~| ',
      '  \\===/  ',
      '   ‾‾‾   ',
    ],
  },
  {
    kanji: '烏賊',
    romaji: 'ika',
    haiku: '透き通る肉に、夜の海がうつる。',
    art: [
      '   ___   ',
      '  /   \\  ',
      ' |     | ',
      '  \\===/  ',
      '   ‾‾‾   ',
    ],
  },
  {
    kanji: '蛸',
    romaji: 'tako',
    haiku: '吸盤の記録、噛みしめれば八方の旅。',
    art: [
      '   ___   ',
      '  /   \\  ',
      ' |∗∗∗∗∗| ',
      '  \\===/  ',
      '   ‾‾‾   ',
    ],
  },
  {
    kanji: '玉子',
    romaji: 'tamago',
    haiku: '黄色の沈黙。火は静かに、甘さに変わる。',
    art: [
      '   ___   ',
      '  /   \\  ',
      ' |═════| ',
      '  \\---/  ',
      '   ‾‾‾   ',
    ],
  },
  {
    kanji: '雲丹',
    romaji: 'uni',
    haiku: 'うみの臓腑、舌のうえで星になる。',
    art: [
      '  _____  ',
      ' ‖░░░░░‖ ',
      ' ‖∴∴∴∴∴‖ ',
      ' ‖═════‖ ',
      '  ‾‾‾‾‾  ',
    ],
  },
  {
    kanji: '鰯',
    romaji: 'iwashi',
    haiku: '群れの一尾、皿の上で個になる。',
    art: [
      '   ___   ',
      '  /   \\  ',
      ' |░▓░▓░| ',
      '  \\===/  ',
      '   ‾‾‾   ',
    ],
  },
  {
    kanji: 'いくら',
    romaji: 'ikura',
    haiku: 'ひとつぶに千の秋。噛めば塩の海。',
    art: [
      '  _____  ',
      ' ‖•••••‖ ',
      ' ‖•••••‖ ',
      ' ‖═════‖ ',
      '  ‾‾‾‾‾  ',
    ],
  },
  {
    kanji: '巻',
    romaji: 'maki',
    haiku: '海苔は夜、米は月。咀嚼すれば一晩。',
    art: [
      '   ___   ',
      '  /◯◯◯\\  ',
      ' |◯◯◯◯◯| ',
      '  \\◯◯◯/  ',
      '   ‾‾‾   ',
    ],
  },
];
