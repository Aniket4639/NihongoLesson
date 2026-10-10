import { vocabulary as n5Vocabulary } from './n5/vocabulary'
import { grammar as n5Grammar } from './n5/grammar'
import { kanji as n5Kanji } from './n5/kanji'
import { reading as n5Reading } from './n5/reading'
import { vocabulary as n4Vocabulary } from './n4/vocabulary'
import { grammar as n4Grammar } from './n4/grammar'
import { kanji as n4Kanji } from './n4/kanji'
import { reading as n4Reading } from './n4/reading'
import { vocabulary as n3Vocabulary } from './n3/vocabulary'
import { grammar as n3Grammar } from './n3/grammar'
import { kanji as n3Kanji } from './n3/kanji'
import { reading as n3Reading } from './n3/reading'
import { vocabulary as n2Vocabulary } from './n2/vocabulary'
import { grammar as n2Grammar } from './n2/grammar'
import { kanji as n2Kanji } from './n2/kanji'
import { reading as n2Reading } from './n2/reading'
import { vocabulary as n1Vocabulary } from './n1/vocabulary'
import { grammar as n1Grammar } from './n1/grammar'
import { kanji as n1Kanji } from './n1/kanji'
import { reading as n1Reading } from './n1/reading'
import { vocabulary as businessVocabulary } from './business/vocabulary'
import { grammar as businessGrammar } from './business/grammar'
import { kanji as businessKanji } from './business/kanji'
import { reading as businessReading } from './business/reading'

export { levels, sections } from './levels'
export { realLife } from './realLife'

const content = {
  n5: { vocabulary: n5Vocabulary, grammar: n5Grammar, kanji: n5Kanji, reading: n5Reading },
  n4: { vocabulary: n4Vocabulary, grammar: n4Grammar, kanji: n4Kanji, reading: n4Reading },
  n3: { vocabulary: n3Vocabulary, grammar: n3Grammar, kanji: n3Kanji, reading: n3Reading },
  n2: { vocabulary: n2Vocabulary, grammar: n2Grammar, kanji: n2Kanji, reading: n2Reading },
  n1: { vocabulary: n1Vocabulary, grammar: n1Grammar, kanji: n1Kanji, reading: n1Reading },
  business: { vocabulary: businessVocabulary, grammar: businessGrammar, kanji: businessKanji, reading: businessReading },
}

export const getContent = (level, section) => content[level]?.[section]
