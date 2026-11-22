export type EmailPriority = "high" | "medium" | "normal";

export type EmailCategory =
  | "work"
  | "personal"
  | "meeting"
  | "follow_up"
  | "notification"
  | "other";

export interface InboxEmail {
  id: string;
  sender: string;
  senderEmail?: string;
  subject: string;
  preview?: string;
  body?: string;

  timestamp?: string;
  timestampValue?: string;

  unread?: boolean;
  priority?: EmailPriority;
  category?: EmailCategory;

  hasAttachments?: boolean;
  attachmentCount?: number;

  meetingRequest?: boolean;
  requiresApproval?: boolean;
  draftReply?: string | null;

  aiSummary?: string;
  recommendedAction?: string;
}

export interface InboxResponse {
  emails: InboxEmail[];
  unreadCount?: number;
  priorityCount?: number;
  actionRequiredCount?: number;
}

export interface DraftReplyResponse {
  id: string;
  emailId: string;
  draft: string;
  requiresApproval: boolean;
  createdAt: string;
}

export interface InboxStats {
  total: number;
  unread: number;
  priority: number;
  actionRequired: number;
}
