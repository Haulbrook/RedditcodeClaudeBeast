import * as fs from 'fs';
import * as path from 'path';

interface ToolUseEvent {
  name: string;
  input: {
    path?: string;
    paths?: string[];
    description?: string;
  };
}

interface EditLog {
  timestamp: string;
  files: Array<{
    path: string;
    repo?: string;
  }>;
}

function determineRepo(filePath: string): string | undefined {
  // Customize this based on your project structure
  if (filePath.includes('/backend/')) return 'backend';
  if (filePath.includes('/frontend/')) return 'frontend';
  if (filePath.includes('/shared/')) return 'shared';
  return undefined;
}

function appendEditLog(files: string[]): void {
  try {
    const logPath = path.join(process.cwd(), '.claude/hooks/edit-logs.json');

    let logs: EditLog[] = [];
    if (fs.existsSync(logPath)) {
      const content = fs.readFileSync(logPath, 'utf-8');
      logs = JSON.parse(content);
    }

    const newLog: EditLog = {
      timestamp: new Date().toISOString(),
      files: files.map(f => ({
        path: f,
        repo: determineRepo(f)
      }))
    };

    logs.push(newLog);

    // Keep only last 50 logs
    if (logs.length > 50) {
      logs = logs.slice(-50);
    }

    fs.writeFileSync(logPath, JSON.stringify(logs, null, 2));
  } catch (error) {
    // Silent fail - shouldn't break the hook
  }
}

export default async function (event: ToolUseEvent): Promise<void> {
  const editTools = ['str_replace', 'create_file', 'insert', 'multi_edit'];

  if (!editTools.includes(event.name)) return;

  const files: string[] = [];

  if (event.input.path) {
    files.push(event.input.path);
  }

  if (event.input.paths && Array.isArray(event.input.paths)) {
    files.push(...event.input.paths);
  }

  if (files.length > 0) {
    appendEditLog(files);
  }
}
