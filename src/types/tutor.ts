export type AppView = 'prototype' | 'wireframe';

export type PlatformMode = 'mobile' | 'desktop';

export type PrototypeScreen = 'home' | 'hub' | 'tutor' | 'summary';

export type LanguageLock = 'en' | 'hinglish' | 'hi';

export type SpeechPacing = 0.75 | 1 | 1.25;

export type TutorModeId = 'mock-test' | 'homework' | 'concept' | 'practice';

export type VoiceOrbState = 'idle' | 'listening' | 'thinking' | 'speaking';

export type RepeatUsageChoice =
  | 'definitely'
  | 'maybe-quiet'
  | 'prefer-typing'
  | null;

export type ClarityFeedbackOption =
  | 'clear'
  | 'accent-miss'
  | 'language-switch';

export interface BlackboardProblem {
  id: string;
  shortTitle: string;
  subject: string;
  classTag: string;
  equationPrompt: string;
  steps: string[];
  verification: string;
  recapBullets: string[];
  mode: TutorModeId;
  progressPercent: number;
}

export interface ConversationTurn {
  id: string;
  role: 'student' | 'tutor';
  text: string;
  language: LanguageLock;
  timestamp: string;
}

export interface HomeMessage {
  id: string;
  role: 'student' | 'assistant';
  text: string;
  suggestedTopicId?: string;
}

export interface SamplePrompt {
  id: string;
  label: string;
  utterance: string;
  language: LanguageLock;
  topicId: string;
  subjectTag: string;
}

export interface SessionRecord {
  id: string;
  topicId: string;
  topicTitle: string;
  mode: TutorModeId;
  language: LanguageLock;
  durationMinutes: number;
  exchanges: number;
  equationPrompt: string;
  recapBullets: string[];
  verification: string;
  bookmarked: boolean;
  repeatChoice: RepeatUsageChoice;
  voiceCheckUtterance: string;
  clarityFeedback: ClarityFeedbackOption | null;
  completedAt: string;
}

export interface ResearchBarrier {
  id: string;
  percentage: string;
  numericValue: number;
  title: string;
  studentContext: string;
  designFix: string;
  targetScreen: PrototypeScreen;
  targetScreenLabel: string;
}
