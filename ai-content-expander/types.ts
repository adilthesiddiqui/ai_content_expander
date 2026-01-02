export enum Platform {
  LINKEDIN = 'LinkedIn',
  TWITTER = 'Twitter/X',
  BLOG = 'Blog Post',
  NEWSLETTER = 'Newsletter',
  EMAIL = 'Professional Email',
  INSTAGRAM = 'Instagram Caption',
  SCRIPT = 'Video Script'
}

export enum Tone {
  PROFESSIONAL = 'Professional',
  CONVERSATIONAL = 'Conversational',
  PERSUASIVE = 'Persuasive',
  EDUCATIONAL = 'Educational',
  WITTY = 'Witty',
  EMPATHETIC = 'Empathetic'
}

export enum Length {
  SHORT = 'Short',
  MEDIUM = 'Medium',
  LONG = 'Long'
}

export interface ExpansionConfig {
  platform: Platform;
  tone: Tone;
  audience: string;
  length: Length;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  input: string;
  output: string;
  config: ExpansionConfig;
}

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
  currentOutput: string;
}