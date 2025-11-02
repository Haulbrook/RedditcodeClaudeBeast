# Project Overview

[Add your project-specific information here]

## Quick Commands

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Run linter

## Task Management Workflow

### Starting Large Tasks

When exiting plan mode with an accepted plan:

1. **Create Task Directory**:
   ```bash
   mkdir -p ~/path/to/project/dev/active/[task-name]/
   ```

2. **Create Documents**:
   - `[task-name]-plan.md` - The accepted plan
   - `[task-name]-context.md` - Key files, decisions, important notes
   - `[task-name]-tasks.md` - Checklist of work items

3. **Update Regularly**:
   - Mark tasks complete immediately
   - Update context with new decisions
   - Note any blockers or issues

### Continuing Tasks

- Check `/dev/active/` for existing tasks
- Read all three files before proceeding
- Update "Last Updated" timestamps
- Move to `/dev/completed/` when done

## Important Notes

- Always use Planning Mode for new features
- Review plans thoroughly before implementation
- Update dev docs before compacting conversations
- Run builds after making changes
- Use code review agents periodically

## Skills System

Skills are automatically activated based on:

- Keywords in your prompt
- Files being edited
- Content patterns detected

Current skills:

- `backend-dev-guidelines` - API/backend patterns
- `frontend-dev-guidelines` - React/UI patterns
- `skill-developer` - Creating new skills

## Custom Commands

- `/dev-docs` - Create comprehensive strategic plan and dev docs
- `/dev-docs-update` - Update dev docs before compaction
- `/code-review` - Launch architectural code review

[Add more project-specific information below]
