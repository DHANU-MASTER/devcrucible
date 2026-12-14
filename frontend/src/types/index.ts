/**
 * DevCrucible — shared TypeScript types.
 * Mirrors the Java backend DTO contracts (session, intake, workflow, agents).
 */

export type AgentId = 0 | 1 | 2 | 3 | 4 | 5;
export type AgentName =
  | "Visionary Ideator"
  | "Product Strategist"
  | "Technical Architect"
  | "Agile Project Manager"
  | "Lead Developer"
  | "Gatekeeper";

export type AgentStatus = "waiting" | "working" | "completed" | "needs-input" | "failed";

export interface ProjectIdea {
  id: string;
  name: string;
  tagline: string;
  pitch: string;
  whyImpressive: string;
}

export interface ProductSpec {
  coreHook: string;
  mvpFeatures: string[];
  stretchFeatures: string[];
  elevatorPitch: string;
}

export interface ArchitecturePlan {
  frontend: string;
  backend: string;
  database: string;
  thirdPartyApis: { name: string; justification: string }[];
  stackJustifications: { technology: string; why: string }[];
}

export interface RoadmapWeek {
  week: number;
  title: string;
  tasks: string[];
}

export interface Roadmap {
  weeks: RoadmapWeek[];
}

export interface UploadedDocument {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  extractedText: string;
  status: "uploading" | "extracting" | "ready" | "failed";
}

export interface ProjectSession {
  id: string;
  status: "created" | "intake" | "ideation" | "scoping" | "architecting" | "planning" | "building" | "complete";
  createdAt: string;
  ideaText: string;
  documents: UploadedDocument[];
  selectedIdeaId: string | null;
  ideas: ProjectIdea[];
  productSpec: ProductSpec | null;
  architecture: ArchitecturePlan | null;
  roadmap: Roadmap | null;
  agentStates: AgentState[];
}

export interface AgentState {
  agentId: AgentId;
  agentName: AgentName;
  status: AgentStatus;
  detail: string;
  startedAt: string | null;
  completedAt: string | null;
}

export interface GatekeeperChallenge {
  challengeId: string;
  type: "predict-output" | "spot-trap";
  snippet: string;
  question: string;
  hint: string | null;
}

export interface GatekeeperResult {
  challengeId: string;
  correct: boolean;
  explanation: string;
  automationUnlocked: boolean;
}

export interface ApiError {
  error: string;
  message: string;
  status: number;
}

export interface CreateSessionRequest {
  ideaText: string;
  documents?: { name: string; mimeType: string; size: number }[];
}

export interface SelectIdeaRequest {
  ideaId: string;
}

export interface AskAgent4Request {
  question: string;
  currentWeekTask?: string;
}

export interface GatekeeperVerifyRequest {
  challengeId: string;
  answer: string;
}