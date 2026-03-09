import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';
import { OrgRole } from '../models/Organization';

export const requireRole = (allowedRoles: OrgRole[]) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const organizationId = req.headers['x-organization-id'] as string;
      const user = req.user;

      if (!organizationId) {
        return res.status(400).json({ success: false, error: 'Organization ID is required in headers (x-organization-id)' });
      }

      // Check if user is part of the organization and has the required role
      const orgMember = user.organizations?.find((org: any) => org.organizationId.toString() === organizationId);
      
      // Note: Ideally, user and organization membership should be fetched appropriately or joined in DB.
      // Assuming we have an endpoint that validates the current membership.
      // For this boilerplate, the organization controller handles it directly, 
      // but here is a simple implementation skeleton for role checks.

      if (!orgMember || !allowedRoles.includes(orgMember.role)) {
        return res.status(403).json({ success: false, error: 'Forbidden: Insufficient role permissions' });
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
