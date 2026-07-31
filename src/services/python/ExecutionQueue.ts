export interface ExecutionTask {
  id: string;
  code: string;
  filename: string;
  vfs: Record<string, string>;
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
}

export class ExecutionQueue {
  private queue: ExecutionTask[] = [];
  private isProcessing = false;

  public enqueue(task: ExecutionTask): void {
    this.queue.push(task);
    this.processNext();
  }

  public clear(): void {
    this.queue = [];
    this.isProcessing = false;
  }

  public get pendingCount(): number {
    return this.queue.length;
  }

  private processNext(): void {
    if (this.isProcessing || this.queue.length === 0) return;
    this.isProcessing = true;
  }

  public completeTask(): void {
    this.isProcessing = false;
    this.queue.shift();
    this.processNext();
  }
}

export const executionQueue = new ExecutionQueue();
