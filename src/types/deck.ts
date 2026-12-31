export type ActiveView = 'deck' | 'all' | 'poster' | 'review' | 'summary';

export type TrlStageId = 'trl-1-3' | 'trl-4-5' | 'trl-6' | 'trl-7-8' | 'trl-9';

export type AgencyTrackId = 'aim' | 'dst' | 'birac';

export interface TrlStage {
  id: TrlStageId;
  stageLabel: string;
  name: string;
  range: string;
  description: string;
}

export interface AgencyTrack {
  id: AgencyTrackId;
  agency: string;
  session: string;
  fit: string;
}

export interface SlideMeta {
  index: number;
  number: string;
  shortTitle: string;
  section: string;
}

export interface ChecklistItem {
  id: string;
  category: 'Hardware' | 'Documentation' | 'Safety' | 'Jury Readiness';
  label: string;
  detail: string;
}

export interface JuryQuestion {
  id: string;
  question: string;
  answer: string;
  focus: string;
}

export interface ReelItem {
  id: string;
  rankLabel: string;
  title: string;
  metricLabel: string;
  views: string;
  likes: string;
  url: string;
  imageUrl: string;
  caption: string;
}

export interface DeckConfig {
  trlStage: TrlStageId;
  agencyTrack: AgencyTrackId;
  reviewPortUrl: string;
  customTagline: string;
  instagramHandle: string;
  activeUsersLabel: string;
  topReels: ReelItem[];
}
