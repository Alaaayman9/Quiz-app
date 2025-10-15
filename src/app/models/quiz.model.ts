export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: string;
  selected?: string | null;
}