export const reading = [
  {
    id: 'business-email',
    title: '打ち合わせのお願い',
    titleEn: 'A Meeting Request Email',
    paragraphs: [
      '株式会社ABC 営業部 山田様\nいつもお世話になっております。株式会社サクラの鈴木です。',
      '先日ご提案いただいた件につきまして、改めてお打ち合わせのお時間をいただきたく、ご連絡いたしました。来週の火曜日または水曜日の午後はいかがでしょうか。',
      'ご多忙のところ恐れ入りますが、ご都合をお知らせいただければ幸いです。何卒よろしくお願い申し上げます。',
    ],
    translation: [
      'To Mr./Ms. Yamada, Sales Dept., ABC Co., Ltd. Thank you for your continued support. This is Suzuki from Sakura Co., Ltd.',
      'Regarding the proposal you gave us the other day, I am writing to ask for time to meet again. Would Tuesday or Wednesday afternoon next week suit you?',
      'I apologize for troubling you when you are busy, but I would be grateful if you could let me know your availability. Thank you in advance for your kind consideration.',
    ],
    questions: [
      { q: 'このメールの目的は何ですか。', options: ['契約を断ること', '打ち合わせを依頼すること', '見積もりを送ること'], answer: 1 },
    ],
  },
  {
    id: 'morning-meeting',
    title: '朝礼での報告',
    titleEn: 'Reporting at the Morning Meeting',
    paragraphs: [
      'おはようございます。営業部の佐藤です。本日の予定をご報告いたします。',
      '午前十時から、取引先との会議がございます。午後は、新製品の見積もりを作成し、三時までに部長へ提出いたします。以上です。',
    ],
    translation: [
      'Good morning. This is Sato from the Sales Department. I will report today\'s schedule.',
      'From ten a.m. there is a meeting with a client. In the afternoon, I will prepare a quotation for the new product and submit it to the manager by three. That is all.',
    ],
    questions: [
      { q: '午後に佐藤さんは何をしますか。', options: ['出張に行く', '見積もりを作る', '会議に出る'], answer: 1 },
    ],
  },
]
