class ApiError extends Error {
    constructor(status, message) {
        super();
        this.status = status;
        this.message = message;
    }

    static notFound(message) {
        return new ApiError(404, `Не найдено: ${message}`);
    }

    static badRequest(message) {
        return new ApiError(400, `Bad Request: ${message}`);
    }

    static internal(message) {
        return new ApiError(500, `Внутренняя ошибка сервера: ${message}`);
    }

    static forbidden(message) {
        return new ApiError(403, `Ошибка доступа: ${message}`)
    }
}

module.exports = ApiError;