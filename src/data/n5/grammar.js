export const grammar = [
  {
    pattern: 'AはBです',
    meaning: 'A is B',
    structure: 'Noun + は + Noun + です',
    note: 'The basic sentence pattern. は is read "wa" when used as a particle.',
    examples: [
      { jp: '私は学生です。', en: 'I am a student.' },
      { jp: 'これは本です。', en: 'This is a book.' },
    ],
  },
  {
    pattern: '〜ます',
    meaning: 'Polite present / future verb ending',
    structure: 'Verb stem + ます',
    note: 'Use ません for negative, ました for past.',
    examples: [
      { jp: '毎日、コーヒーを飲みます。', en: 'I drink coffee every day.' },
      { jp: '明日、東京へ行きます。', en: 'I will go to Tokyo tomorrow.' },
    ],
  },
  {
    pattern: '〜がほしいです',
    meaning: 'I want (a thing)',
    structure: 'Noun + が + ほしいです',
    note: 'For wanting to do something, use 〜たいです.',
    examples: [{ jp: '新しいスマホがほしいです。', en: 'I want a new smartphone.' }],
  },
  {
    pattern: '〜たいです',
    meaning: 'I want to (do something)',
    structure: 'Verb stem + たいです',
    note: 'Describes the speaker\'s own wishes.',
    examples: [
      { jp: '日本に行きたいです。', en: 'I want to go to Japan.' },
      { jp: 'ラーメンを食べたいです。', en: 'I want to eat ramen.' },
    ],
  },
  {
    pattern: '〜てください',
    meaning: 'Please do ...',
    structure: 'Verb て-form + ください',
    note: 'A polite request.',
    examples: [
      { jp: 'ここに名前を書いてください。', en: 'Please write your name here.' },
      { jp: 'ゆっくり話してください。', en: 'Please speak slowly.' },
    ],
  },
]
