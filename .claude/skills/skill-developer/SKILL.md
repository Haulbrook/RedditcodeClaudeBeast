# Skill Developer Guide

This meta-skill guides you in creating new skills following Anthropic's best practices.

## Skill Structure

### Keep Main File Under 500 Lines
The main `SKILL.md` file should be concise and well-organized:
- Overview and purpose
- Quick reference guides
- Essential patterns
- Links to resource files

### Use Progressive Disclosure
Store detailed information in `/resources/` subfolder:
```
skill-name/
├── SKILL.md (< 500 lines)
└── resources/
    ├── detailed-guide.md
    ├── examples.md
    ├── api-reference.md
    └── troubleshooting.md
```

## Skill Metadata

### Add to skill-rules.json
```json
{
  "your-skill-name": {
    "type": "domain",
    "enforcement": "suggest",
    "priority": "high",
    "description": "Brief description of what this skill covers",
    "promptTriggers": {
      "keywords": ["relevant", "keywords"],
      "intentPatterns": ["(regex|patterns)"]
    },
    "fileTriggers": {
      "pathPatterns": ["**/path/to/files/**"],
      "contentPatterns": ["import.*specific", "specific.*pattern"]
    }
  }
}
```

## Content Guidelines

### Use Clear Sections

```markdown
# Skill Name

Brief overview

## Core Concepts
Essential information

## Quick Reference
Common patterns

## Examples
Real-world usage

## Best Practices
Do's and don'ts

## Additional Resources
Links to detailed docs
```

### Provide Complete Examples

```markdown
### Example: User Authentication

**Bad Example:**
❌ Don't store passwords in plain text

**Good Example:**
✅
\`\`\`typescript
import bcrypt from 'bcrypt';

async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}
\`\`\`
```

### Include Decision Trees

Help Claude make the right choice:

```markdown
## When to Use This Pattern

IF creating a new API endpoint:
  → Use Controller → Service → Repository pattern

ELSE IF simple CRUD operation:
  → Service can directly call Repository

ELSE IF complex business logic:
  → Create dedicated Service methods
```

## Testing Your Skill

### Verify Activation

1. Create test prompt with trigger keywords
2. Check hook logs in `.claude/hooks/skill-activation.log`
3. Confirm skill is loaded

### Validate Content

1. Ask Claude to follow patterns from skill
2. Review generated code
3. Ensure consistency with guidelines

## Updating Skills

### Version Control

- Document changes in skill file
- Update examples when patterns change
- Maintain backward compatibility when possible

### Gather Feedback

- Note when Claude misinterprets guidelines
- Refine wording for clarity
- Add examples for common mistakes

## Common Pitfalls

### ❌ Avoid

- Overly verbose main files (keep under 500 lines)
- Vague descriptions
- Missing examples
- Conflicting guidelines
- Outdated patterns

### ✅ Do

- Keep main file focused
- Provide clear examples
- Link to detailed resources
- Update regularly
- Test activation triggers

## Skill Types

### Domain Skills

- Cover specific technical domains (backend, frontend, database)
- High priority
- Auto-activate based on file patterns

### Workflow Skills

- Guide specific processes (deployment, testing, code review)
- Medium priority
- Activate on keywords

### Project Skills

- Project-specific patterns and decisions
- High priority for that project
- Very specific triggers

### Meta Skills

- Skills about skills (like this one)
- Lower priority
- Activate when creating/modifying skills

## Resource Organization

### Detailed Guides

`/resources/detailed-guide.md` - In-depth explanations

### API References

`/resources/api-reference.md` - Complete API documentation

### Examples Library

`/resources/examples.md` - Extensive code examples

### Troubleshooting

`/resources/troubleshooting.md` - Common issues and solutions

## Integration with Scripts

### Attach Utility Scripts

```markdown
## Testing

Use the provided test script:

\`\`\`bash
node scripts/test-feature.js --feature=auth
\`\`\`

The script automatically:
1. Sets up test environment
2. Runs tests
3. Generates report
```

## Conclusion

Good skills are:

- **Concise** - Main file under 500 lines
- **Clear** - Easy to understand and follow
- **Complete** - Cover all common scenarios
- **Current** - Updated with latest patterns
- **Contextual** - Auto-activate when needed
