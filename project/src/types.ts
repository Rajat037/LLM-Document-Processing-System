export interface User {
  name: string;
  email: string;
}

export interface Donation {
  id: string;
  amount: number;
  ngoId: string;
  date: string;
  message?: string;
}

export interface NGO {
  id: string;
  name: string;
  cause: string;
  impactStory: string;
  imageUrl: string;
}

export interface Streak {
  current: number;
  best: number;
  score: number;
}