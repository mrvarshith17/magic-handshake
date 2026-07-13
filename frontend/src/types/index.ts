// Shared frontend types.
// These mirror the Job Orchestrator's lifecycle from the Backend Requirements doc:
// Created -> Funded -> InProgress -> EvidenceSubmitted -> Verified/Disputed -> Released/Refunded

export type Role = "customer" | "worker";

export type JobStatus =
  | "created"
  | "funded"
  | "in_progress"
  | "evidence_submitted"
  | "verified"
  | "disputed"
  | "released"
  | "refunded";

export interface User {
  id: string;
  name: string;
  phone: string;
  role: Role;
  trustScore: number; // 0-100, read from the Reputation Registry via backend
  kycVerified: boolean;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  budgetMin: number;
  budgetMax: number;
  status: JobStatus;
  createdAt: string;
  customerName?: string;
  workerName?: string;
}

// Central place to describe each status for badges / timelines.
// Keeping this in one file means the color + label never drift apart across screens.
export const JOB_STATUS_META: Record<
  JobStatus,
  { label: string; tone: "neutral" | "info" | "warning" | "success" | "danger" }
> = {
  created: { label: "Posted", tone: "neutral" },
  funded: { label: "Funded", tone: "info" },
  in_progress: { label: "In progress", tone: "info" },
  evidence_submitted: { label: "Evidence submitted", tone: "warning" },
  verified: { label: "Verified", tone: "success" },
  disputed: { label: "In dispute", tone: "danger" },
  released: { label: "Payment released", tone: "success" },
  refunded: { label: "Refunded", tone: "neutral" },
};

// Ordered list used to render the GPay/PhonePe-style transaction timeline on Job Detail.
export const JOB_STATUS_ORDER: JobStatus[] = [
  "created",
  "funded",
  "in_progress",
  "evidence_submitted",
  "verified",
  "released",
];
