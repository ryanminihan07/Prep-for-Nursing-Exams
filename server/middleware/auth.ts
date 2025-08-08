import { Request, Response, NextFunction } from 'express';

/**
 * Enhanced authentication middleware that ensures JSON responses
 * Prevents HTML redirect responses that cause JSON parsing errors
 */
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  // Always set JSON content type for API endpoints
  res.setHeader('Content-Type', 'application/json');
  
  const session = req.session as any;
  
  if (!session || !session.userId) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required',
      error: 'Please log in to access this resource',
      needsLogin: true
    });
  }
  
  // Verify session is valid
  if (!session.userEmail) {
    return res.status(401).json({
      success: false,
      message: 'Invalid session',
      error: 'Session is corrupted, please log in again',
      needsLogin: true
    });
  }
  
  next();
}

/**
 * Optional authentication middleware for endpoints that work with or without auth
 */
export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  // Always set JSON content type for API endpoints
  res.setHeader('Content-Type', 'application/json');
  
  // Just proceed - the endpoint can check session existence if needed
  next();
}

/**
 * Admin authentication middleware
 */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  // Always set JSON content type for API endpoints
  res.setHeader('Content-Type', 'application/json');
  
  const session = req.session as any;
  
  if (!session || !session.userId) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required',
      error: 'Please log in to access admin resources',
      needsLogin: true
    });
  }
  
  // Additional admin checks would go here
  // For now, just pass through to the existing admin logic in routes
  next();
}