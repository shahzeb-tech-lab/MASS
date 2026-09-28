export type RiskLevel = "low" | "medium" | "high";

export type Approval = {
  id: string;
  title: string;
  detail: string;
  description: string;
  status: "pending" | "approved";
  risk: RiskLevel;
  requestedBy: string;
  tool: string;
  createdAt: string;
};

export type Email = {
  id: string;
  sender: string;
  initials: string;
  subject: string;
  preview: string;
  time: string;
  priority: "Critical" | "Important" | "Normal";
  category: "Client" | "Career" | "Internal" | "Newsletter";
  unread?: boolean;
  meetingRequest?: boolean;
};

export type CalendarEvent = {
  id: string;
  title: string;
  time: string;
  duration: string;
  person: string;
  type: "Client" | "Internal" | "Focus" | "Personal";
};

export type Task = {
  id: string;
  title: string;
  detail: string;
  due: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
};

export type Automation = {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  runs: number;
};

export const approvals: Approval[] = [
  { id: "approval-client-reply", title: "Send client reply", detail: "Reply to the client proposal with the suggested meeting options.", description: "AI drafted a response to the client proposal.", status: "pending", risk: "medium", requestedBy: "AI Orchestrator", tool: "gmail.send_email", createdAt: "8 min ago" },
  { id: "approval-calendar-event", title: "Create calendar event", detail: "Schedule the client meeting for tomorrow at 2:30 PM.", description: "Create an event after the client confirms the slot.", status: "pending", risk: "medium", requestedBy: "Calendar Agent", tool: "calendar.create_event", createdAt: "12 min ago" }
];

export const emails: Email[] = [
  { id: "email-1", sender: "Sarah Chen", initials: "SC", subject: "Proposal review and next steps", preview: "Can we meet tomorrow to walk through the proposal?", time: "8:42 AM", priority: "Critical", category: "Client", unread: true, meetingRequest: true },
  { id: "email-2", sender: "Marcus Lee", initials: "ML", subject: "Weekly product leadership sync", preview: "The agenda is ready for our weekly sync.", time: "9:15 AM", priority: "Important", category: "Internal", unread: true },
  { id: "email-3", sender: "Talent Network", initials: "TN", subject: "Three new role matches", preview: "Your saved search found new opportunities.", time: "Yesterday", priority: "Normal", category: "Career" },
  { id: "email-4", sender: "Design Weekly", initials: "DW", subject: "The latest issue", preview: "A curated digest of design and product news.", time: "Yesterday", priority: "Normal", category: "Newsletter" }
];

export const calendarEvents: CalendarEvent[] = [
  { id: "event-1", title: "Client proposal review", time: "10:00 AM", duration: "45 min", person: "Sarah Chen", type: "Client" },
  { id: "event-2", title: "Product leadership sync", time: "12:30 PM", duration: "30 min", person: "Marcus Lee", type: "Internal" },
  { id: "event-3", title: "Focus block", time: "2:00 PM", duration: "90 min", person: "Deep work", type: "Focus" },
  { id: "event-4", title: "Dinner with family", time: "7:30 PM", duration: "2 hr", person: "Personal", type: "Personal" }
];

export const tasks: Task[] = [
  { id: "task-1", title: "Review client proposal", detail: "Summarize risks and prepare talking points.", due: "Today", priority: "High", completed: false },
  { id: "task-2", title: "Send hiring feedback", detail: "Share the final notes with the hiring panel.", due: "Today", priority: "Medium", completed: false },
  { id: "task-3", title: "Update quarterly goals", detail: "Add progress notes before Friday's review.", due: "Tomorrow", priority: "Medium", completed: false },
  { id: "task-4", title: "Read product newsletter", detail: "Save useful ideas for the next planning session.", due: "This week", priority: "Low", completed: true }
];

export const automations: Automation[] = [
  { id: "flow-1", name: "Client meeting assistant", trigger: "New client email", action: "Draft reply and request approval", enabled: true, runs: 18 },
  { id: "flow-2", name: "Newsletter triage", trigger: "Newsletter arrives", action: "Label and archive", enabled: true, runs: 42 },
  { id: "flow-3", name: "Daily briefing", trigger: "Every weekday at 8 AM", action: "Send push summary", enabled: false, runs: 6 }
];

export const integrationCatalog = [
  { id: "gmail", name: "Gmail", description: "Email triage, summaries and drafts", status: "Connected" },
  { id: "calendar", name: "Google Calendar", description: "Availability, conflicts and scheduling", status: "Connected" },
  { id: "telegram", name: "Telegram", description: "Optional notifications channel", status: "Available" }
];
