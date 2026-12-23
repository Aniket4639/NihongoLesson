export const grammar = [
  {
    pattern: '〜ようと思っています',
    meaning: 'I am thinking of doing ...',
    structure: 'Volitional form + と思っています',
    note: 'Expresses a plan you have already been considering.',
    examples: [{ jp: '来年、日本で働こうと思っています。', en: 'I am thinking of working in Japan next year.' }],
  },
  {
    pattern: '〜ことがある',
    meaning: 'I have (done) ... before',
    structure: 'Verb た-form + ことがある',
    note: 'Talks about past experience.',
    examples: [{ jp: '富士山に登ったことがあります。', en: 'I have climbed Mt. Fuji before.' }],
  },
  {
    pattern: '〜ながら',
    meaning: 'while doing ...',
    structure: 'Verb stem + ながら',
    note: 'Two actions by the same person at the same time. The main action comes last.',
    examples: [{ jp: '音楽を聞きながら勉強します。', en: 'I study while listening to music.' }],
  },
  {
    pattern: '〜ように言われました',
    meaning: 'I was told to ... (passive)',
    structure: 'Verb dictionary / ない form + ように言われました',
    note: 'Passive form of 言う, used to report an instruction someone gave you.',
    examples: [{ jp: '先生に宿題を出すように言われました。', en: 'The teacher told me to hand in my homework.' }],
  },
  {
    pattern: '〜そうです',
    meaning: 'It looks like ...',
    structure: 'い-adj stem / verb stem + そうです',
    note: 'Based on what you see. Different from the hearsay そうです.',
    examples: [
      { jp: 'このケーキはおいしそうです。', en: 'This cake looks delicious.' },
      { jp: '雨が降りそうです。', en: 'It looks like it will rain.' },
    ],
  },
]
