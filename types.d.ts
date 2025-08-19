export type IssueRow = {
  problem: string;
  date: string; // DD/MM/YYYY
  ntkUrl?: string;
  tvkUrl?: string;
};
export type ProtestRow = {
  protest: string;
  date: string;
  ntkUrl?: string;
  tvkUrl?: string;
  ntkSpeechMin?: number;
  tvkSpeechMin?: number;
};
export type PressRow = {
  date: string;
  party: 'NTK' | 'TVK';
  durationMin: number;
  youtube?: string;
};
export type ConferenceRow = {
  topic: string;
  date: string;
  party: 'NTK' | 'TVK';
  durationMin: number;
  youtube?: string;
};

export type Party = 'NTK' | 'TVK';
