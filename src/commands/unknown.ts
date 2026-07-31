export function handleUnknownCommand(cmd: string): string {
  return `bash: ${cmd}: command not found. Type 'help' for available commands.`;
}
