export function handleHistoryCommand(history: string[]): string {
  if (history.length === 0) return 'No command history available.';
  return history.map((cmd, idx) => `  ${idx + 1}  ${cmd}`).join('\n');
}
