import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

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

function getAffectedRepos(): Set<string> {
  const logs = loadEditLogs();
  const repos = new Set<string>();

  for (const log of logs) {
    for (const file of log.files) {
      if (file.repo) {
        repos.add(file.repo);
      }
    }
  }

  return repos;
}

function runBuild(repo: string): { success: boolean; errors: string[]; errorCount: number } {
  try {
    // Customize these build commands based on your project
    const buildCommands: Record<string, string> = {
      'backend': 'cd backend && npm run build',
      'frontend': 'cd frontend && npm run build',
      'shared': 'cd shared && npm run build'
    };

    const command = buildCommands[repo];
    if (!command) {
      return { success: true, errors: [], errorCount: 0 };
    }

    const output = execSync(command, {
      encoding: 'utf-8',
      stdio: 'pipe',
      timeout: 60000 // 60 second timeout
    });

    return { success: true, errors: [], errorCount: 0 };

  } catch (error: any) {
    const output = error.stdout || error.stderr || error.message;
    const errorLines = output.split('\n').filter((line: string) =>
      line.includes('error TS') ||
      line.includes('Error:') ||
      line.toLowerCase().includes('failed')
    );

    return {
      success: false,
      errors: errorLines.slice(0, 10), // First 10 errors
      errorCount: errorLines.length
    };
  }
}

function formatBuildResults(results: Map<string, ReturnType<typeof runBuild>>): string {
  if (results.size === 0) return '';

  let output = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔨 BUILD CHECK RESULTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

  let hasErrors = false;

  for (const [repo, result] of results) {
    if (result.success) {
      output += `\n✅ ${repo}: Build successful\n`;
    } else {
      hasErrors = true;
      output += `\n❌ ${repo}: ${result.errorCount} error(s) found\n`;

      if (result.errorCount < 5) {
        output += `\nErrors:\n${result.errors.join('\n')}\n`;
      } else {
        output += `\nShowing first 5 errors:\n${result.errors.slice(0, 5).join('\n')}\n`;
        output += `\n⚠️  ${result.errorCount} total errors - consider using /build-and-fix command or launching build-error-resolver agent\n`;
      }
    }
  }

  if (hasErrors) {
    output += `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️  ACTION REQUIRED: Please fix the errors above
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
  } else {
    output += `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✨ All builds passed successfully!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
  }

  return output;
}

export default async function (): Promise<string> {
  const affectedRepos = getAffectedRepos();

  if (affectedRepos.size === 0) {
    return ''; // No repos to check
  }

  const buildResults = new Map<string, ReturnType<typeof runBuild>>();

  for (const repo of affectedRepos) {
    const result = runBuild(repo);
    buildResults.set(repo, result);
  }

  return formatBuildResults(buildResults);
}
