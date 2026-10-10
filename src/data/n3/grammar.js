export const grammar = [
  {
    pattern: '〜わけがない',
    meaning: 'There is no way that ...',
    structure: 'Plain form + わけがない',
    note: 'Strong denial of a possibility.',
    examples: [{ jp: '彼が一人でできるわけがない。', en: 'There\'s no way he can do it alone.' }],
  },
  {
    pattern: '〜ことになる',
    meaning: 'It has been decided that ...; it turns out that ...',
    structure: 'Verb dictionary / ない form + ことになる',
    note: 'The decision was made by someone else or by circumstances.',
    examples: [{ jp: '来月、大阪に転勤することになりました。', en: 'It has been decided that I\'ll transfer to Osaka next month.' }],
  },
  {
    pattern: '〜ように',
    meaning: 'so that ...; in order to ...',
    structure: 'Verb dictionary / potential / ない form + ように',
    note: 'Expresses a goal that is not directly controllable.',
    examples: [{ jp: '忘れないように、メモします。', en: 'I\'ll take notes so that I don\'t forget.' }],
  },
  {
    pattern: '〜ばかり',
    meaning: 'only; nothing but; just did',
    structure: 'Noun / Verb て-form + ばかり; Verb た-form + ばかり',
    note: 'Meaning changes with the form: "always doing" vs "just did".',
    examples: [
      { jp: '弟はゲームばかりしている。', en: 'My brother does nothing but play games.' },
      { jp: '日本に来たばかりです。', en: 'I have just come to Japan.' },
    ],
  },
  {
    pattern: '〜によると',
    meaning: 'According to ...',
    structure: 'Noun + によると + hearsay ending (そうだ・らしい)',
    note: 'Marks the source of information.',
    examples: [{ jp: '天気予報によると、明日は雪だそうです。', en: 'According to the forecast, it will snow tomorrow.' }],
  },
]
