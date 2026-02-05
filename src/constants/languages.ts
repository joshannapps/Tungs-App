export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGES: Language[] = [
  { code: 'es', name: 'Spanish', nativeName: 'Espanol', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Francais', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Portugues', flag: '🇧🇷' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', flag: '🇰🇪' },
];

export const GOALS = [
  { id: 'faith', label: 'Deepen my faith', icon: '✝️' },
  { id: 'language', label: 'Learn a new language', icon: '🗣️' },
  { id: 'both', label: 'Both!', icon: '🎯' },
  { id: 'missions', label: 'Prepare for missions', icon: '🌍' },
];

export const DAILY_GOALS = [
  { id: 'casual', minutes: 5, label: 'Casual', description: '5 min/day' },
  { id: 'regular', minutes: 10, label: 'Regular', description: '10 min/day' },
  { id: 'serious', minutes: 15, label: 'Serious', description: '15 min/day' },
  { id: 'intense', minutes: 20, label: 'Intense', description: '20 min/day' },
];

export const PROFICIENCY_LEVELS = [
  { id: 'beginner', label: 'Beginner', description: "I'm just starting" },
  { id: 'elementary', label: 'Elementary', description: 'I know some basics' },
  { id: 'intermediate', label: 'Intermediate', description: 'I can hold a conversation' },
  { id: 'advanced', label: 'Advanced', description: "I'm nearly fluent" },
];
