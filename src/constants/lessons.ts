export interface VocabWord {
  word: string;
  translation: string;
  transliteration?: string;
  audioHint?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface LessonData {
  id: string;
  title: string;
  subtitle: string;
  verseRef: string;
  verseText: string;
  verseTranslation: string;
  vocabulary: VocabWord[];
  dialogue: { speaker: string; text: string; translation: string }[];
  quiz: QuizQuestion[];
  xpReward: number;
}

export const SAMPLE_LESSONS: Record<string, LessonData[]> = {
  es: [
    {
      id: 'es-1',
      title: 'In the Beginning',
      subtitle: 'Genesis 1:1',
      verseRef: 'Genesis 1:1',
      verseText: 'En el principio Dios creo los cielos y la tierra.',
      verseTranslation: 'In the beginning God created the heavens and the earth.',
      vocabulary: [
        { word: 'principio', translation: 'beginning' },
        { word: 'Dios', translation: 'God' },
        { word: 'creo', translation: 'created' },
        { word: 'cielos', translation: 'heavens' },
        { word: 'tierra', translation: 'earth' },
      ],
      dialogue: [
        { speaker: 'A', text: 'En el principio, Dios creo todo.', translation: 'In the beginning, God created everything.' },
        { speaker: 'B', text: 'Si, El creo los cielos y la tierra.', translation: 'Yes, He created the heavens and the earth.' },
        { speaker: 'A', text: 'Que maravilloso es Dios!', translation: 'How wonderful God is!' },
      ],
      quiz: [
        { question: 'What does "principio" mean?', options: ['End', 'Beginning', 'Middle', 'Top'], correctIndex: 1 },
        { question: 'What does "Dios" mean?', options: ['Earth', 'Heaven', 'God', 'World'], correctIndex: 2 },
        { question: 'What does "tierra" mean?', options: ['Sky', 'Earth', 'Sea', 'Stars'], correctIndex: 1 },
        { question: 'What does "cielos" mean?', options: ['Hills', 'Rivers', 'Heavens', 'Trees'], correctIndex: 2 },
      ],
      xpReward: 20,
    },
    {
      id: 'es-2',
      title: 'God is Love',
      subtitle: '1 John 4:8',
      verseRef: '1 John 4:8',
      verseText: 'El que no ama no conoce a Dios, porque Dios es amor.',
      verseTranslation: 'Whoever does not love does not know God, because God is love.',
      vocabulary: [
        { word: 'ama', translation: 'loves' },
        { word: 'conoce', translation: 'knows' },
        { word: 'amor', translation: 'love' },
        { word: 'porque', translation: 'because' },
      ],
      dialogue: [
        { speaker: 'A', text: 'Dios es amor.', translation: 'God is love.' },
        { speaker: 'B', text: 'Si, debemos amar a todos.', translation: 'Yes, we should love everyone.' },
        { speaker: 'A', text: 'El amor viene de Dios.', translation: 'Love comes from God.' },
      ],
      quiz: [
        { question: 'What does "amor" mean?', options: ['Faith', 'Hope', 'Love', 'Joy'], correctIndex: 2 },
        { question: 'What does "conoce" mean?', options: ['Knows', 'Creates', 'Loves', 'Sees'], correctIndex: 0 },
        { question: 'What does "porque" mean?', options: ['Where', 'When', 'Because', 'Who'], correctIndex: 2 },
      ],
      xpReward: 20,
    },
    {
      id: 'es-3',
      title: 'The Lord is My Shepherd',
      subtitle: 'Psalm 23:1',
      verseRef: 'Psalm 23:1',
      verseText: 'El Senor es mi pastor, nada me faltara.',
      verseTranslation: 'The Lord is my shepherd, I shall not want.',
      vocabulary: [
        { word: 'Senor', translation: 'Lord' },
        { word: 'pastor', translation: 'shepherd' },
        { word: 'nada', translation: 'nothing' },
        { word: 'faltara', translation: 'will lack' },
      ],
      dialogue: [
        { speaker: 'A', text: 'El Senor es mi pastor.', translation: 'The Lord is my shepherd.' },
        { speaker: 'B', text: 'Nada nos faltara.', translation: 'We shall lack nothing.' },
        { speaker: 'A', text: 'El cuida de nosotros.', translation: 'He takes care of us.' },
      ],
      quiz: [
        { question: 'What does "pastor" mean?', options: ['King', 'Shepherd', 'Father', 'Friend'], correctIndex: 1 },
        { question: 'What does "nada" mean?', options: ['Everything', 'Something', 'Nothing', 'Always'], correctIndex: 2 },
      ],
      xpReward: 20,
    },
  ],
  fr: [
    {
      id: 'fr-1',
      title: 'In the Beginning',
      subtitle: 'Genesis 1:1',
      verseRef: 'Genesis 1:1',
      verseText: 'Au commencement, Dieu crea les cieux et la terre.',
      verseTranslation: 'In the beginning God created the heavens and the earth.',
      vocabulary: [
        { word: 'commencement', translation: 'beginning' },
        { word: 'Dieu', translation: 'God' },
        { word: 'crea', translation: 'created' },
        { word: 'cieux', translation: 'heavens' },
        { word: 'terre', translation: 'earth' },
      ],
      dialogue: [
        { speaker: 'A', text: 'Au commencement, Dieu a tout cree.', translation: 'In the beginning, God created everything.' },
        { speaker: 'B', text: 'Oui, Il a cree les cieux et la terre.', translation: 'Yes, He created the heavens and the earth.' },
      ],
      quiz: [
        { question: 'What does "commencement" mean?', options: ['End', 'Beginning', 'Middle', 'Top'], correctIndex: 1 },
        { question: 'What does "Dieu" mean?', options: ['Earth', 'Heaven', 'God', 'World'], correctIndex: 2 },
        { question: 'What does "terre" mean?', options: ['Sky', 'Earth', 'Sea', 'Stars'], correctIndex: 1 },
      ],
      xpReward: 20,
    },
  ],
};

export function getLessonsForLanguage(langCode: string): LessonData[] {
  return SAMPLE_LESSONS[langCode] || SAMPLE_LESSONS['es'] || [];
}
