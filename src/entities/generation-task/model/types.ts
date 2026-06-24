export type GenType = 'text' | 'image' | 'video' | 'audio';

export type TaskStatus = 'queued' | 'running' | 'done' | 'failed' | 'canceled';

export interface GenerationTask {
  id: string;
  type: GenType;
  model: string;
  prompt: string;
  status: TaskStatus;
  progress: number; // 0–100
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
  credits: number;
}
