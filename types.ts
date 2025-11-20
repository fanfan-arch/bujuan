// Tag Types
export enum TagColor {
  GOLD = 'brand-gold',   // High consensus / Core trait
  RED = 'brand-red',     // Warning / Negative trait
  BLUE = 'brand-blue',   // Neutral / Interest
  GREY = 'brand-grey',   // Unverified / Self-proclaimed
}

export interface Tag {
  id: string;
  label: string;
  color: TagColor;
  weight: number; // 0 to 100
  isSelfDefined: boolean;
}

export interface AIToolRecommendation {
  toolName: string;
  description: string;
  reason: string;
  category: 'Productivity' | 'Mental Health' | 'Skill' | 'Finance';
}

export interface AnalysisResult {
  extractedTags: Tag[];
  summary: string;
  recommendations: AIToolRecommendation[];
  consumptionAnalysis?: {
    wasteScore: number; // 1-10
    suggestion: string;
  };
}

export type UserRole = 'admin' | 'user';
export type UserStatus = 'active' | 'banned';

export interface UserProfile {
  id: string;
  name: string;
  email: string; // Added for management
  avatarUrl: string;
  bio: string;
  role: UserRole; // Added for permissions
  status: UserStatus; // Added for moderation
  tags: Tag[];
  compatibilityScore?: number; // 0-100
}

export interface FeedItem {
  id: string;
  user: UserProfile;
  type: 'video' | 'image' | 'text';
  contentUrl?: string;
  text: string;
  timestamp: string;
  isJoined?: boolean; // Local state for UI interaction
}