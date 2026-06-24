export function formatDuration(ms: number): string {
  if (ms < 60_000) return `${Math.round(ms / 1000)}с`;
  return `${Math.round(ms / 60_000)}м`;
}

export function formatElapsed(startedAt: Date, completedAt?: Date): string {
  const ms = (completedAt ?? new Date()).getTime() - startedAt.getTime();
  return formatDuration(ms);
}

export function formatCredits(credits: number): string {
  return `${credits} cr`;
}

export function formatProgress(progress: number): string {
  return `${Math.round(progress)}%`;
}
