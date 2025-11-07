class ApiError extends Error {
    constructor(statusCode, message = "An error occured", errors = []) {
        super(message)
        this.statusCode = statusCode;
        this.message = message;
        this.errors = errors;
        this.success = false;
    }
};

export { ApiError }