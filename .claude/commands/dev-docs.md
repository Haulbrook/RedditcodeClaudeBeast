You are tasked with creating comprehensive development documentation for a new feature or task.

## Your Goal

Create THREE interconnected documents that will guide implementation:
1. Strategic plan
2. Context document
3. Task checklist

## Process

### Step 1: Gather Context

Research the codebase thoroughly:
- Read relevant files and documentation
- Understand current architecture
- Identify integration points
- Review existing patterns
- Note dependencies

Spend time doing this well. Good context gathering = good plan.

### Step 2: Create Strategic Plan

Create a file: `/dev/active/[task-name]/[task-name]-plan.md`

Include:
- **Executive Summary**: Brief overview and goals
- **Context & Background**: Current state and why this is needed
- **Technical Approach**: Architecture, patterns, technologies
- **Implementation Phases**: Broken down into logical phases
- **Task Checklist**: Flat list of all tasks
- **Risk Assessment**: Potential issues and mitigation
- **Success Metrics**: How to verify success
- **Timeline Estimate**: Realistic time estimates

### Step 3: Create Context Document

Create a file: `/dev/active/[task-name]/[task-name]-context.md`

```markdown
# Context: [Task Name]

**Created:** [Date]
**Last Updated:** [Date]

## Key Files
List important files with their purpose:
- `/path/to/file1.ts` - Handles user authentication
- `/path/to/file2.ts` - Database schema definitions

## Important Decisions
Document key decisions made:
- **Database Choice**: Using PostgreSQL for ACID compliance
- **API Pattern**: RESTful with standard HTTP methods

## Integration Points
Note how this connects to other systems:
- **Auth Service**: Validates tokens before processing
- **Email Service**: Sends notifications on completion

## Technical Notes
Important technical details:
- Rate limiting: 100 requests/minute per user
- Caching: Redis with 5-minute TTL

## Assumptions
What we're assuming to be true:
- Users have valid email addresses
- System handles UTC timestamps

## Next Steps
Immediate next actions:
1. Implement Phase 1 tasks
2. Set up test environment
3. Review with team

## Questions & Blockers
Open questions:
- Q: Should we support batch operations?
- Blocker: Waiting for API key from external service
```

### Step 4: Create Task Checklist

Create a file: `/dev/active/[task-name]/[task-name]-tasks.md`

```markdown
# Tasks: [Task Name]

**Created:** [Date]
**Last Updated:** [Date]
**Status:** In Progress

## Phase 1: [Phase Name]
- [ ] Create database migration
- [ ] Implement repository methods
- [ ] Add service layer logic
- [ ] Write unit tests

## Phase 2: [Phase Name]
- [ ] Create API endpoints
- [ ] Add request validation
- [ ] Implement error handling
- [ ] Write integration tests

## Phase 3: [Phase Name]
- [ ] Build frontend components
- [ ] Connect to API
- [ ] Add loading states
- [ ] Handle errors gracefully

## Completed Tasks
Move completed tasks here with completion date:
- [x] Initial research (2024-01-15)
- [x] Architecture design (2024-01-16)

## Notes
Track important updates:
- 2024-01-17: Changed approach to use repository pattern
- 2024-01-18: Added validation requirements
```

## Output Format

After creating all three files, present a summary:

```markdown
# Dev Docs Created: [Task Name]

## Files Created
1. 📋 `/dev/active/[task-name]/[task-name]-plan.md`
   - Complete strategic plan with phases and timeline

2. 📝 `/dev/active/[task-name]/[task-name]-context.md`
   - Key files, decisions, and integration points

3. ✅ `/dev/active/[task-name]/[task-name]-tasks.md`
   - Actionable task checklist

## Quick Summary
[2-3 sentence overview of what's being built]

## Ready to Start
The dev docs are complete and ready for implementation. You can now:
1. Review the plan in detail
2. Begin Phase 1 tasks
3. Update context and tasks as you progress

## Reminder
- Update task checklist as you complete items
- Note important decisions in context file
- Update "Last Updated" timestamps
```

## Best Practices

### Be Thorough

- Don't rush the research phase
- Read entire relevant files
- Understand the why, not just the what

### Be Specific

- Tasks should be actionable
- Include file paths
- Specify what needs to be done

### Be Realistic

- Estimate time honestly
- Note potential blockers
- Plan for testing time

### Be Clear

- Use simple language
- Avoid jargon without explanation
- Format for readability

## Remember

These documents are the foundation for successful implementation. They should be:

- Clear enough for anyone to understand
- Detailed enough to guide implementation
- Flexible enough to adapt as needed

Take your time, be thorough, and set the project up for success.
