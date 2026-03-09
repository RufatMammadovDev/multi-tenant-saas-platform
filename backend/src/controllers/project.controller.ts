import { Request, Response, NextFunction } from 'express';
import { projectRepository } from '../repositories/ProjectRepository';
import { AuthRequest } from '../middlewares/auth';
import { z } from 'zod';

const createProjectSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
});

export class ProjectController {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { name, description } = createProjectSchema.parse(req.body);
      const organizationId = req.headers['x-organization-id'] as string;

      if (!organizationId) {
        return res.status(400).json({ success: false, error: 'Organization ID is required in headers (x-organization-id)' });
      }

      const project = await projectRepository.create({
        name,
        description,
        organization: organizationId as any,
        createdBy: req.user._id as any,
      });

      res.status(201).json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  }

  async getOrgProjects(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const organizationId = req.headers['x-organization-id'] as string;

      if (!organizationId) {
        return res.status(400).json({ success: false, error: 'Organization ID is required in headers' });
      }

      const projects = await projectRepository.findByOrganizationId(organizationId);
      res.status(200).json({ success: true, data: projects });
    } catch (error) {
      next(error);
    }
  }
}

export const projectController = new ProjectController();
