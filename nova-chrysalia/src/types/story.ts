export interface JournalEntry {
  id: string;
  number: string;
  date: string;
  title: string;
  location: string;
  author: string;
  paragraphs: string[];
}

export interface Character {
  id: string;
  name: string;
  title: string;
  quote: string;
  symbol?: string;
}