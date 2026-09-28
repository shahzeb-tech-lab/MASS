export type RagSourceType =
  | "memory"
  | "email"
  | "calendar"
  | "task"
  | "automation"
  | "conversation";

export interface RagSource {
  id: string;
  type: RagSourceType;
  title: string;
  content?: string;
  relevance?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserMemory {
  id: string;
  userId: string;
  content: string;
  category?: string;
  source?: RagSourceType;
  importance?: number;
  createdAt: string;
  updatedAt: string;
}

export interface RetrievedContext {
  id: string;
  content: string;
  source: RagSource;
  relevanceScore: number;
}

export interface RagQuery {
  query: string;
  topK?: number;
  sourceTypes?: RagSourceType[];
}

export interface RagResponse {
  query: string;
  contexts: RetrievedContext[];
  generatedAnswer?: string;
  retrievedAt: string;
}

export interface RagStatus {
  enabled: boolean;
  connected: boolean;
  lastRetrievalAt?: string;
}