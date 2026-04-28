export interface HanziInfo {
  char: string;
  pinyin: string[];
  radical: string;
  strokes: number;
  meaning: string;
  words: string[];
}

export interface StudyRecord {
  char: string;
  timestamp: number;
  practiceCount: number;
  testScore?: number;
}

export interface FavoriteItem {
  char: string;
  timestamp: number;
}

export interface WrongItem {
  char: string;
  timestamp: number;
  wrongStrokes: number[];
}

export interface Course {
  id: string;
  name: string;
  description: string;
  characters: string[];
}
