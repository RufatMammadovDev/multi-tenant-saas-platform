import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import { userRepository } from '../repositories/UserRepository';
import { generateTokens, verifyToken } from '../utils/jwt';
import { registerSchema, loginSchema, refreshTokenSchema } from '../validators/auth.validators';

export class AuthController {
  
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, name } = registerSchema.parse(req.body);
      
      const existingUser = await userRepository.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ success: false, error: 'Email already exists' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = await userRepository.create({ email, passwordHash, name });

      const { accessToken, refreshToken } = generateTokens(user._id as unknown as string);
      
      res.status(201).json({
        success: true,
        data: {
          user: { id: user._id as unknown as string, email: user.email, name: user.name },
          accessToken,
          refreshToken
        }
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = loginSchema.parse(req.body);

      const user = await userRepository.findByEmail(email);
      if (!user) {
        return res.status(401).json({ success: false, error: 'Invalid credentials' });
      }

      const isValid = await bcrypt.compare(password, user.passwordHash);
      if (!isValid) {
        return res.status(401).json({ success: false, error: 'Invalid credentials' });
      }

      const { accessToken, refreshToken } = generateTokens(user._id as unknown as string);

      res.status(200).json({
        success: true,
        data: {
          user: { id: user._id as unknown as string, email: user.email, name: user.name },
          accessToken,
          refreshToken
        }
      });
    } catch (error) {
      next(error);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = refreshTokenSchema.parse(req.body);
      const decoded = verifyToken(refreshToken);

      if (!decoded || decoded.type !== 'refresh') {
        return res.status(401).json({ success: false, error: 'Invalid refresh token' });
      }

      const { accessToken, refreshToken: newRefresh } = generateTokens(decoded.userId);

      res.status(200).json({
        success: true,
        data: {
          accessToken,
          refreshToken: newRefresh
        }
      });
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController();
