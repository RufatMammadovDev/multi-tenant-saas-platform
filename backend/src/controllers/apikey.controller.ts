import { Request, Response, NextFunction } from 'express';
import { ApiKey } from '../models/ApiKey';
import { AuthRequest } from '../middlewares/auth';
import crypto from 'crypto';

export class ApiKeyController {
  
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      const organizationId = req.headers['x-organization-id'] as string;

      if (!organizationId || !name) {
        return res.status(400).json({ success: false, error: 'Missing req fields' });
      }

      // Generate a raw key
      const rawKey = `sk_test_${crypto.randomBytes(24).toString('hex')}`;
      
      // Hash the key for DB storage
      const keyHash = crypto.createHash('sha256').update(rawKey).digest('hex');

      await ApiKey.create({
        keyHash,
        name,
        organization: organizationId,
        createdBy: req.user._id,
      });

      // ONLY SHOW IT ONCE
      res.status(201).json({ success: true, key: rawKey });
    } catch (error) {
      next(error);
    }
  }

  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const organizationId = req.headers['x-organization-id'] as string;

      if (!organizationId) {
        return res.status(400).json({ success: false, error: 'Organization ID is required' });
      }

      const keys = await ApiKey.find({ organization: organizationId }).select('-keyHash').exec();
      res.status(200).json({ success: true, data: keys });
    } catch (error) {
      next(error);
    }
  }
}

export const apiKeyController = new ApiKeyController();
