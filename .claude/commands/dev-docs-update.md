You are tasked with updating development documentation before a conversation compaction.

## Your Goal

Update the context and task files to reflect current state so work can continue seamlessly in a new session.

## Process

### Step 1: Find Active Task

Look in `/dev/active/` for the current task directory.

### Step 2: Update Context File

Update `/dev/active/[task-name]/[task-name]-context.md`:

```markdown
**Last Updated:** [Current Date/Time]

## Recent Changes
[Add new section at top with recent updates]

### [Date] - [Brief Description]
- Change 1
- Change 2
- Important decision made

## Key Files
[Update with any new important files]

## Important Decisions
[Add any new decisions made]

## Technical Notes
[Add any new technical insights]

## Next Steps
[Update with current next steps]
1. [Most immediate action]
2. [Following action]
3. [After that]

## Questions & Blockers
[Update with current state]
```

### Step 3: Update Task File

Update `/dev/active/[task-name]/[task-name]-tasks.md`:

```markdown
**Last Updated:** [Current Date/Time]
**Status:** [In Progress/Blocked/etc]

## [Current Phase]
- [x] Completed task 1
- [x] Completed task 2
- [ ] Current task in progress
- [ ] Next task

[Move completed tasks to Completed section]

## Completed Tasks
- [x] Task 1 (2024-01-15)
- [x] Task 2 (2024-01-16)
- [x] Task 3 (2024-01-17)

## Notes
- [Today's Date]: [Important note about current state]
- [Today's Date]: [What's working well]
- [Today's Date]: [Any issues encountered]
```

### Step 4: Create Continuation Summary

Create a brief summary for the next session:

```markdown
# Continuation Summary: [Task Name]

## Current State
[Where we are now - 2-3 sentences]

## What Was Just Completed
- Item 1
- Item 2
- Item 3

## What's Next
1. [Immediate next task]
2. [Following task]
3. [After that]

## Important Context
[Any critical information needed to continue]

## Files Currently Being Modified
- `/path/to/file1.ts` - [What's being done]
- `/path/to/file2.ts` - [What's being done]

## To Continue
Simply say "continue" in the next session and I'll:
1. Read the updated context file
2. Review the task checklist
3. Pick up exactly where we left off
```

## Output Format

Present a clear update summary:

```markdown
# Dev Docs Updated: [Task Name]

## Updates Applied

### Context File Updated
- Added recent changes section
- Updated next steps
- Noted important decision about [X]
- Added blocker: [if any]

### Tasks File Updated
- Marked 5 tasks as completed
- Updated current phase status
- Added notes about progress

## Current Status
**Phase:** [Current Phase Name]
**Progress:** [X/Y] tasks completed in current phase
**Next Action:** [What should happen next]

## Ready for Compaction
All progress has been documented. To continue in a new session:
1. Say "continue"
2. I'll read the dev docs
3. We'll pick up where we left off

## Quick Stats
- Total tasks completed: X
- Tasks remaining: Y
- Estimated time remaining: Z hours
```

## Best Practices

### Be Complete

- Don't miss any completed work
- Note all important decisions
- Document any issues encountered

### Be Accurate

- Update timestamps
- Move completed tasks properly
- Reflect actual current state

### Be Forward-Looking

- Clear next steps
- Note dependencies
- Flag blockers

### Be Concise

- Keep updates focused
- Use bullet points
- Highlight critical info

## Remember

The goal is to make continuation seamless. Someone (or Claude) should be able to:

1. Read these updated docs
2. Understand exactly where things stand
3. Know precisely what to do next

Document thoroughly but efficiently.
