import * as fs from 'fs';
import * as path from 'path';

interface SkillRule {
  type: string;
  enforcement: string;
  priority: string;
  description: string;
  promptTriggers: {
    keywords: string[];
    intentPatterns: string[];
  };
  fileTriggers: {
    pathPatterns: string[];
    contentPatterns: string[];
  };
}

interface SkillRules {
  skills: Record<string, SkillRule>;
  rules: {
    maxSkillsPerPrompt: number;
    priorityOrder: string[];
    enableLogging: boolean;
    logFilePath: string;
  };
}

interface UserMessage {
  role: string;
  content: string;
}

function loadSkillRules(): SkillRules | null {
  try {
    const rulesPath = path.join(process.cwd(), '.claude/hooks/skill-rules.json');
    const rulesContent = fs.readFileSync(rulesPath, 'utf-8');
    return JSON.parse(rulesContent);
  } catch (error) {
    console.error('Failed to load skill-rules.json:', error);
    return null;
  }
}

function analyzePrompt(prompt: string, rules: SkillRules): string[] {
  const matchedSkills: Array<{ name: string; priority: string; score: number }> = [];
  const promptLower = prompt.toLowerCase();

  for (const [skillName, skillRule] of Object.entries(rules.skills)) {
    let score = 0;

    // Check keywords
    for (const keyword of skillRule.promptTriggers.keywords) {
      if (promptLower.includes(keyword.toLowerCase())) {
        score += 2;
      }
    }

    // Check intent patterns
    for (const pattern of skillRule.promptTriggers.intentPatterns) {
      const regex = new RegExp(pattern, 'i');
      if (regex.test(prompt)) {
        score += 5;
      }
    }

    if (score > 0) {
      matchedSkills.push({
        name: skillName,
        priority: skillRule.priority,
        score: score
      });
    }
  }

  // Sort by priority and score
  const priorityMap: Record<string, number> = {
    'critical': 4,
    'high': 3,
    'medium': 2,
    'low': 1
  };

  matchedSkills.sort((a, b) => {
    const priorityDiff = (priorityMap[b.priority] || 0) - (priorityMap[a.priority] || 0);
    if (priorityDiff !== 0) return priorityDiff;
    return b.score - a.score;
  });

  // Return top skills (limited by maxSkillsPerPrompt)
  return matchedSkills
    .slice(0, rules.rules.maxSkillsPerPrompt)
    .map(s => s.name);
}

function formatSkillReminder(skillNames: string[], rules: SkillRules): string {
  if (skillNames.length === 0) return '';

  const skillDescriptions = skillNames.map(name => {
    const skill = rules.skills[name];
    return `   • ${name}: ${skill.description}`;
  }).join('\n');

  return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 SKILL ACTIVATION CHECK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Based on your request, the following skills may be relevant:

${skillDescriptions}

Please review these skills before proceeding with your response.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
}

function logActivation(skillNames: string[], prompt: string, rules: SkillRules): void {
  if (!rules.rules.enableLogging) return;

  try {
    const logPath = path.join(process.cwd(), rules.rules.logFilePath);
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] Activated skills: ${skillNames.join(', ')}\nPrompt: ${prompt.substring(0, 100)}...\n\n`;

    fs.appendFileSync(logPath, logEntry);
  } catch (error) {
    // Silent fail - logging shouldn't break the hook
  }
}

export default async function (messages: UserMessage[]): Promise<UserMessage[]> {
  const rules = loadSkillRules();
  if (!rules) return messages;

  // Get the last user message
  const lastMessage = messages[messages.length - 1];
  if (!lastMessage || lastMessage.role !== 'user') return messages;

  const prompt = lastMessage.content;
  const matchedSkills = analyzePrompt(prompt, rules);

  if (matchedSkills.length > 0) {
    const reminder = formatSkillReminder(matchedSkills, rules);
    logActivation(matchedSkills, prompt, rules);

    // Prepend the reminder to the user's message
    lastMessage.content = reminder + '\n' + prompt;
  }

  return messages;
}
