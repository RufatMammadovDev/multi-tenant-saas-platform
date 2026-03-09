import { Router } from 'express';
import { orgController } from '../controllers/org.controller';
import { authenticate } from '../middlewares/auth';
import { requireRole } from '../middlewares/role';
import { OrgRole } from '../models/Organization';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/orgs:
 *   post:
 *     summary: Create a new organization
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', orgController.create);

/**
 * @swagger
 * /api/orgs/me:
 *   get:
 *     summary: Get user's organizations
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.get('/me', orgController.getMyOrgs);

/**
 * @swagger
 * /api/orgs/invite:
 *   post:
 *     summary: Invite member to organization
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.post('/invite', requireRole([OrgRole.OWNER, OrgRole.ADMIN]), orgController.inviteMember);

export default router;
