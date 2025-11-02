# Backend Development Guidelines

This skill provides comprehensive guidelines for backend API development, focusing on clean architecture, error handling, and best practices.

## Architecture Pattern

Follow the layered architecture pattern:

**Routes → Controllers → Services → Repositories**

### Routes
- Define API endpoints
- Apply middleware
- Route to appropriate controllers
- Handle request parsing

### Controllers
- Receive HTTP requests
- Validate input
- Call appropriate services
- Format responses
- Handle HTTP-specific concerns

### Services
- Contain business logic
- Coordinate between repositories
- Handle transactions
- Perform validation
- Process data transformations

### Repositories
- Interact with database
- Abstract data access
- Provide clean interface for data operations
- Handle query building

## Error Handling

### Always use try-catch blocks
```typescript
async function createUser(data: CreateUserDto) {
  try {
    const user = await userRepository.create(data);
    return { success: true, data: user };
  } catch (error) {
    logger.error('Failed to create user:', error);
    throw new ApplicationError('User creation failed', 500);
  }
}
```

### Custom Error Classes

```typescript
export class ApplicationError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'ApplicationError';
  }
}

export class ValidationError extends ApplicationError {
  constructor(message: string) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

export class NotFoundError extends ApplicationError {
  constructor(resource: string) {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}
```

## Database Operations

### Use Repository Pattern

```typescript
// repositories/user.repository.ts
export class UserRepository {
  async findById(id: string): Promise<User | null> {
    try {
      return await prisma.user.findUnique({ where: { id } });
    } catch (error) {
      logger.error('Database error in findById:', error);
      throw new ApplicationError('Database operation failed');
    }
  }

  async create(data: CreateUserDto): Promise<User> {
    try {
      return await prisma.user.create({ data });
    } catch (error) {
      logger.error('Database error in create:', error);
      throw new ApplicationError('User creation failed');
    }
  }
}
```

### Always wrap database operations in error handling

## API Response Format

### Success Response

```typescript
{
  success: true,
  data: { /* response data */ },
  message: "Operation successful"
}
```

### Error Response

```typescript
{
  success: false,
  error: {
    code: "ERROR_CODE",
    message: "Human-readable error message",
    details: { /* optional additional info */ }
  }
}
```

## Validation

### Use DTOs (Data Transfer Objects)

```typescript
export interface CreateUserDto {
  email: string;
  name: string;
  password: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
}
```

### Validate at controller level

```typescript
export class UserController {
  async create(req: Request, res: Response) {
    try {
      // Validate input
      const validationError = validateCreateUserDto(req.body);
      if (validationError) {
        return res.status(400).json({
          success: false,
          error: validationError
        });
      }

      const result = await userService.create(req.body);
      return res.status(201).json(result);
    } catch (error) {
      return this.handleError(error, res);
    }
  }
}
```

## Testing

### Write tests for all layers

- Repository tests: Database operations
- Service tests: Business logic
- Controller tests: Request/response handling
- Integration tests: End-to-end flows

## Security

### Never expose sensitive data

- Sanitize error messages
- Hash passwords
- Validate all input
- Use parameterized queries
- Implement rate limiting

## Logging

### Log appropriately

```typescript
// Info level
logger.info('User created', { userId: user.id });

// Error level
logger.error('Failed to create user', { error, data });

// Debug level
logger.debug('Processing request', { requestId });
```

## Additional Resources

For more detailed information, see:

- `/resources/controller-patterns.md`
- `/resources/service-patterns.md`
- `/resources/repository-patterns.md`
- `/resources/error-handling.md`
- `/resources/testing-guide.md`
