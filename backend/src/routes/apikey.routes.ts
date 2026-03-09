import { Router } from 'express';
import { apiKeyController } from '../controllers/apikey.controller';
import { authenticate } from '../middlewares/auth';
import { requireRole } from '../middlewares/role';
import { OrgRole } from '../models/Organization';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/apikeys:
 *   post:
 *     summary: Generate a new API key for the organization
 *     tags: [ApiKeys]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-organization-id
 *         required: true
 *         schema:
 *           type: string
 */
router.post('/', requireRole([OrgRole.OWNER, OrgRole.ADMIN]), apiKeyController.create);

/**
 * @swagger
 * /api/apikeys:
 *   get:
 *     summary: List API keys for the organization
 *     tags: [ApiKeys]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-organization-id
 *         required: true
 *         schema:
 *           type: string
 */
router.get('/', requireRole([OrgRole.OWNER, OrgRole.ADMIN]), apiKeyController.list);

export default router;
