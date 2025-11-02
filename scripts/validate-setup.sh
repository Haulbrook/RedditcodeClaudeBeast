#!/bin/bash

echo "========================================="
echo "Claude Code Advanced Setup Validation"
echo "========================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check directories
echo "Checking directory structure..."

dirs=(
  ".claude/hooks"
  ".claude/skills"
  ".claude/agents"
  ".claude/commands"
  "dev/active"
  "dev/completed"
  "dev/archived"
  "scripts"
)

for dir in "${dirs[@]}"; do
  if [ -d "$dir" ]; then
    echo -e "${GREEN}✓${NC} $dir exists"
  else
    echo -e "${RED}✗${NC} $dir missing"
  fi
done

echo ""
echo "Checking configuration files..."

# Check files
files=(
  ".claude/hooks/skill-rules.json"
  ".claude/hooks/user-prompt-submit.ts"
  ".claude/hooks/stop-event.ts"
  ".claude/hooks/file-edit-tracker.ts"
  ".claude/hooks/build-checker.ts"
  "CLAUDE.md"
)

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo -e "${GREEN}✓${NC} $file exists"
  else
    echo -e "${RED}✗${NC} $file missing"
  fi
done

echo ""
echo "Checking skills..."

skills=(
  ".claude/skills/backend-dev-guidelines/SKILL.md"
  ".claude/skills/frontend-dev-guidelines/SKILL.md"
  ".claude/skills/skill-developer/SKILL.md"
)

for skill in "${skills[@]}"; do
  if [ -f "$skill" ]; then
    echo -e "${GREEN}✓${NC} $skill exists"
  else
    echo -e "${YELLOW}⚠${NC} $skill missing (optional)"
  fi
done

echo ""
echo "Checking agents..."

agents=(
  ".claude/agents/strategic-plan-architect.md"
  ".claude/agents/code-architecture-reviewer.md"
  ".claude/agents/build-error-resolver.md"
)

for agent in "${agents[@]}"; do
  if [ -f "$agent" ]; then
    echo -e "${GREEN}✓${NC} $agent exists"
  else
    echo -e "${YELLOW}⚠${NC} $agent missing (optional)"
  fi
done

echo ""
echo "Checking commands..."

commands=(
  ".claude/commands/dev-docs.md"
  ".claude/commands/dev-docs-update.md"
  ".claude/commands/code-review.md"
)

for command in "${commands[@]}"; do
  if [ -f "$command" ]; then
    echo -e "${GREEN}✓${NC} $command exists"
  else
    echo -e "${YELLOW}⚠${NC} $command missing (optional)"
  fi
done

echo ""
echo "========================================="
echo "Validation Complete"
echo "========================================="
