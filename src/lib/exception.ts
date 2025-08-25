// This class should not be instantiated directly.
export class BaseError extends Error {
	status: number;
	constructor(message: string, status: number) {
		super(message);
		this.name = this.constructor.name; // Set the name to the class name
		this.status = status; // Set the status code
		Error.captureStackTrace(this, this.constructor); // Capture the stack trace
	}
}

export class RequiresProPlanError extends BaseError {
	constructor(message = "This action requires a pro plan") {
		super(message, 402);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class UnauthorizedError extends BaseError {
	constructor(message = "Unauthorized") {
		super(message, 401);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class BadRequestError extends BaseError {
	constructor(message: string = "Bad Request") {
		super(message, 400);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class NotFoundError extends BaseError {
	constructor(message: string = "Resource not found") {
		super(message, 404);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class ForbiddenError extends BaseError {
	constructor(message: string = "Forbidden") {
		super(message, 403);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class UnprocessableEntityError extends BaseError {
	constructor(message: string = "Unprocessable Entity") {
		super(message, 422);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class InternalServerError extends BaseError {
	constructor(message: string = "Internal Server Error") {
		super(message, 500);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class ConflictError extends BaseError {
	constructor(message: string = "Conflict") {
		super(message, 409);
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class CustomError extends BaseError {
	constructor(message: string, status: number) {
		super(message, status);
		this.name = this.constructor.name; // Set the name to the class name
		Error.captureStackTrace(this, this.constructor); // Capture the stack trace
	}
}

export class DatabaseError extends BaseError {
	constructor(message: string) {
		super(message, 500);
		this.name = this.constructor.name; // Set the name to the class name
		Error.captureStackTrace(this, this.constructor); // Capture the stack trace
	}
}

export class APIError extends BaseError {}
