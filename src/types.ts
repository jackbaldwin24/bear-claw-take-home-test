export type WorkMode = "Remote" | "Hybrid" | "On-site";
export type Priority = "Cold" | "Warm" | "Hot";

export const MILESTONES = [
  "Submission",
  "Client Submission",
  "Interview",
  "Offer Extended",
  "Offer Accepted",
  "Start Date",
  "Archive",
] as const;

export type Milestone = (typeof MILESTONES)[number];

export type Location = {
  street: string;
  city: string;
  state: string;
  zip: string;
  primary?: boolean;
};

export type Note = { text: string; owner: string; date: string };

export type Job = {
  id: string;
  title: string;
  milestone: Milestone;
  statusAccepting: boolean;
  priority: Priority;
  workMode: WorkMode;
  highlight: string;
  owner: string;
  assignee: string;
  company: string;
  companyId: string;
  contact: string;
  contactId: string;
  industry: string;
  minExperience?: number;
  certifications?: string[];
  skills?: string[];
  hardSkills?: string[];
  salary: number;
  benefits: string[];
  kickoffDate: string;
  open: 0 | 1;
  published: 0 | 1;
  dateCreated: string;
  dateModified: string;
  externalLinks: string[];
  locations: Location[];
  descriptions: { internal: string; published: string };
  notes?: Note[];
};

export type Contact = {
  id: string;
  name: string;
  email?: string;
  title?: string;
};

export type Company = {
  id: string;
  name: string;
  contacts: Contact[];
};
