import express from 'express';
import type { Request, Response, NextFunction } from 'express';

// Simple in-memory rate limiting
const requestCounts = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 100; // Max 100 requests per minute

export const rateLimitMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const clientIp = req.ip || req.headers['x-forwarded-for'] as string || 'unknown';
  const now = Date.now();

  if (!requestCounts.has(clientIp)) {
    requestCounts.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    next();
    return;
  }

  const clientData = requestCounts.get(clientIp)!;

  // Reset if window has expired
  if (now > clientData.resetTime) {
    requestCounts.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    next();
    return;
  }

  // Increment counter
  clientData.count++;

  if (clientData.count > RATE_LIMIT_MAX_REQUESTS) {
    res.status(429).json({ message: 'Too many requests, please try again later' });
    return;
  }

  next();
};

// Security headers middleware
export const securityHeadersMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');
  
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');
  
  // Enable XSS filtering
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  // Content Security Policy
  res.setHeader('Content-Security-Policy', "default-src 'self'");
  
  next();
};

// Input sanitization middleware
export const sanitizeInputMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    if (typeof req.body === 'object' && req.body !== null) {
      for (const [key, value] of Object.entries(req.body)) {
        if (typeof value === 'string') {
          // Remove potentially harmful characters
          req.body[key] = value
            .replace(/<script/gi, '')
            .replace(/<\/script>/gi, '')
            .trim();
        }
      }
    }
  }
  next();
};
