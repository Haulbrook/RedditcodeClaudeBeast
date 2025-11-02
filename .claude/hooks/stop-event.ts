import * as fs from 'fs';
import * as path from 'path';

interface EditLog {
  timestamp: string;
  files: Array<{
    path: string;
    repo?: string;
  }>;
}

function loadEditLogs(): EditLog[] {
  try {
    const logPath = path.join(process.cwd(), '.claude/hooks/edit-logs.json');
    if (!fs.existsSync(logPath)) return [];

    const content = fs.readFileSync(logPath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    return [];
  }
}

function analyzeEditedFiles(): { hasBackend: boolean; hasFrontend: boolean; hasRiskyPatterns: boolean; files: string[] } {
  const logs = loadEditLogs();
  if (logs.length === 0) return { hasBackend: false, hasFrontend: false, hasRiskyPatterns: false, files: [] };

  const recentLogs = logs.slice(-10); // Last 10 edits
  const allFiles = recentLogs.flatMap(log => log.files);

  const hasBackend = allFiles.some(f =>
    f.path.includes('/backend/') ||
    f.path.includes('/server/') ||
    f.path.includes('/api/') ||
    f.path.includes('controller') ||
    f.path.includes('service') ||
    f.path.includes('repository')
  );

  const hasFrontend = allFiles.some(f =>
    f.path.includes('/frontend/') ||
    f.path.includes('/src/') ||
    f.path.endsWith('.tsx') ||
    f.path.endsWith('.jsx')
  );

  // Check for risky patterns
  let hasRiskyPatterns = false;
  const filePaths = allFiles.map(f => f.path);

  for (const filePath of filePaths) {
    try {
      const fullPath = path.join(process.cwd(), filePath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        if (
          content.includes('try {') ||
          content.includes('catch (') ||
          content.includes('async ') ||
          content.includes('await ') ||
          content.includes('prisma.') ||
          content.includes('.findMany(') ||
          content.includes('.findUnique(') ||
          content.includes('.create(') ||
          content.includes('.update(') ||
          content.includes('.delete(')
        ) {
          hasRiskyPatterns = true;
          break;
        }
      }
    } catch (error) {
      // Continue checking other files
    }
  }

  return {
    hasBackend,
    hasFrontend,
    hasRiskyPatterns,
    files: filePaths
  };
}

function generateErrorHandlingReminder(analysis: ReturnType<typeof analyzeEditedFiles>): string {
  if (!analysis.hasRiskyPatterns) return '';

  let reminder = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 ERROR HANDLING SELF-CHECK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

  if (analysis.hasBackend) {
    reminder += `
⚠️  Backend Changes Detected
   ${analysis.files.length} file(s) edited

   ❓ Did you add proper error handling in catch blocks?
   ❓ Are database operations wrapped in try-catch?
   ❓ Are errors being logged appropriately?

   💡 Backend Best Practice:
      - All errors should be captured and logged
      - Database operations need error handling
      - API endpoints should return proper error responses
`;
  }

  if (analysis.hasFrontend) {
    reminder += `
⚠️  Frontend Changes Detected
   ${analysis.files.length} file(s) edited

   ❓ Did you add error boundaries where needed?
   ❓ Are async operations properly handled?
   ❓ Do forms have validation and error states?

   💡 Frontend Best Practice:
      - Use error boundaries for component errors
      - Handle loading and error states in async operations
      - Provide user-friendly error messages
`;
  }

  reminder += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

  return reminder;
}

function clearEditLogs(): void {
  try {
    const logPath = path.join(process.cwd(), '.claude/hooks/edit-logs.json');
    fs.writeFileSync(logPath, '[]');
  } catch (error) {
    // Silent fail
  }
}

export default async function (): Promise<string> {
  const analysis = analyzeEditedFiles();
  const reminder = generateErrorHandlingReminder(analysis);

  // Clear logs for next session
  clearEditLogs();

  return reminder;
}
