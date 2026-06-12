export interface Category {
  id: string;
  label: string;
  description: string;
  color: string;
  questionCount: number;
}

export interface Question {
  id: string;
  categoryId: string;
  text: string;
}

export interface PremiumQuestion {
  id: string;
  packId: string;
  text: string;
}

export interface PremiumPack {
  id: string;
  label: string;
  subtitle: string;
  color: string;
}
