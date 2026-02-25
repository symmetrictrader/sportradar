export class DomainError extends Error {
    code: string;
    constructor(message: string, code: string) {
        super(message);
        this.code = code;
        this.name = 'DomainError';
    }
}

export class NotFoundError extends DomainError {
    constructor(entity: string, id?: string) {
        super(`${entity}${id ? ` (${id})` : ''} not found`, 'NOT_FOUND');
        this.name = 'NotFoundError';
    }
}

export class UnauthorizedError extends DomainError {
    constructor(message = 'Not authorized') {
        super(message, 'UNAUTHORIZED');
        this.name = 'UnauthorizedError';
    }
}

export class ValidationError extends DomainError {
    constructor(message: string) {
        super(message, 'VALIDATION');
        this.name = 'ValidationError';
    }
}

export class ConflictError extends DomainError {
    constructor(message: string) {
        super(message, 'CONFLICT');
        this.name = 'ConflictError';
    }
}
