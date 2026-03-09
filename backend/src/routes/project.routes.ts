import { Router } from 'express';
import { projectController } from '../controllers/project.controller';
import { authenticate } from '../middlewares/auth';
import { requireRole } from '../middlewares/role';
import { OrgRole } from '../models/Organization';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/projects:
 *   post:
 *     summary: Create a new project in the organization
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-organization-id
 *         required: true
 *         schema:
 *           type: string
 */
router.post('/', requireRole([OrgRole.OWNER, OrgRole.ADMIN, OrgRole.MEMBER]), projectController.create);

/**
 * @swagger
 * /api/projects:
 *   get:
 *     summary: Get projects for the organization
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-organization-id
 *         required: true
 *         schema:
 *           type: string
 */
router.get('/', requireRole([OrgRole.OWNER, OrgRole.ADMIN, OrgRole.MEMBER]), projectController.getOrgProjects);

export default router;
