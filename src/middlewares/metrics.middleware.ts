import { Request, Response, NextFunction } from 'express';
import {
    httpRequestDuration,
    httpRequestTotal
} from '../config/metrics';

export function metricsMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const start = process.hrtime();

    // When the response finishes being sent to the client,
    // this event will be triggered
    res.on('finish', () => {
        // Calculates the time that has elapsed since the start of the request
        // process.hrtime returns an array with seconds and nanoseconds
        const [seconds, nanoseconds] = process.hrtime(start);
        // Converts the total time to seconds
        // Nanoseconds are divided by 1 billion
        const duration = seconds + nanoseconds / 1e9;
        // Attempts to retrieve the path of the route registered in Express
        // Ex: "/users/:id"
        // If it doesn't exist (e.g., global middleware or error),
        // Uses the actual path of the request
        const route = req.route?.path || req.path;

        httpRequestDuration
            .labels(req.method, route, String(res.statusCode))
            .observe(duration);

        httpRequestTotal
            .labels(req.method, route, String(res.statusCode))
            .inc();
    });

    next();
}