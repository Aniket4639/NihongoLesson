export const grammar = [
  {
    pattern: 'お/ご〜になる (尊敬語)',
    meaning: 'Honorific form for others\' actions',
    structure: 'お + Verb stem + になる / ご + Noun + になる',
    note: 'Use for the actions of customers and superiors.',
    examples: [
      { jp: '部長はもうお帰りになりました。', en: 'The manager has already gone home.' },
      { jp: 'こちらをご覧になってください。', en: 'Please take a look at this.' },
    ],
  },
  {
    pattern: 'お/ご〜する (謙譲語)',
    meaning: 'Humble form for your own actions',
    structure: 'お + Verb stem + する / ご + Noun + する',
    note: 'Lowers yourself to show respect to the listener.',
    examples: [
      { jp: '資料をお送りします。', en: 'I will send you the materials.' },
      { jp: '明日、ご連絡いたします。', en: 'I will contact you tomorrow.' },
    ],
  },
  {
    pattern: '〜させていただきます',
    meaning: 'I will (do) ... (humbly, with permission)',
    structure: 'Verb causative て-form + いただきます',
    note: 'Very common in business, but avoid overusing it.',
    examples: [{ jp: '本日は早退させていただきます。', en: 'I\'ll be leaving early today, if I may.' }],
  },
  {
    pattern: 'お世話になっております',
    meaning: 'Thank you for your continued support (opening greeting)',
    structure: 'Fixed phrase',
    note: 'Standard opening for business emails and calls.',
    examples: [{ jp: 'いつもお世話になっております。〇〇商事の田中です。', en: 'Thank you as always. This is Tanaka from XX Trading.' }],
  },
  {
    pattern: '恐れ入りますが',
    meaning: 'Excuse me, but ... (cushion phrase)',
    structure: 'Fixed phrase + request',
    note: 'Softens requests and refusals.',
    examples: [{ jp: '恐れ入りますが、少々お待ちいただけますか。', en: 'Excuse me, but could you wait a moment?' }],
  },
]
