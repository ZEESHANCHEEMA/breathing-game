export function sanitizeReqSensitiveData(obj) {
    if (!obj || typeof obj !== 'object') return obj;

    const sensitiveKeys = [
        'password',
        'token',
        'secret',
        'authorization',
        'cookie',
    ];
    const sanitized = { ...obj };

    for (const key in sanitized) {
        const lowerKey = key.toLowerCase();
        if (sensitiveKeys.some((sensitive) => lowerKey.includes(sensitive))) {
            sanitized[key] = '***REDACTED***';
        } else if (typeof sanitized[key] === 'object') {
            sanitized[key] = sanitizeReqSensitiveData(sanitized[key]);
        }
    }

    return sanitized;
}
