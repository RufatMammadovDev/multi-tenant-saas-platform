import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { userRepository } from '../repositories/UserRepository';

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded || decoded.type === 'refresh') {
    return res.status(401).json({ success: false, error: 'Unauthorized: Invalid or expired token' });
  }

  const user = await userRepository.findById(decoded.userId);
  if (!user) {
    return res.status(401).json({ success: false, error: 'Unauthorized: User not found' });
  }

  req.user = user;
  next();
};
