import { Request, Response, NextFunction } from 'express';
import { organizationRepository } from '../repositories/OrganizationRepository';
import { createOrgSchema, inviteMemberSchema } from '../validators/org.validators';
import { AuthRequest } from '../middlewares/auth';
import { OrgRole } from '../models/Organization';
import mongoose from 'mongoose';

export class OrgController {
  
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { name, slug } = createOrgSchema.parse(req.body);
      
      const existing = await organizationRepository.findBySlug(slug);
      if (existing) {
        return res.status(400).json({ success: false, error: 'Slug already taken' });
      }

      const org = await organizationRepository.create({
        name,
        slug,
        members: [{
          user: req.user.id,
          role: OrgRole.OWNER,
          joinedAt: new Date()
        }]
      });

      res.status(201).json({ success: true, data: org });
    } catch (error) {
      next(error);
    }
  }

  async getMyOrgs(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const orgs = await organizationRepository.findByUserId(req.user.id);
      res.status(200).json({ success: true, data: orgs });
    } catch (error) {
      next(error);
    }
  }

  async inviteMember(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { email, role } = inviteMemberSchema.parse(req.body);
      const orgId = req.headers['x-organization-id'] as string;

      // Logic to send email and create pending invite...
      // For boilerplate, just returning success
      
      res.status(200).json({ success: true, message: `Invite sent to ${email} as ${role}` });
    } catch (error) {
      next(error);
    }
  }
}

export const orgController = new OrgController();
