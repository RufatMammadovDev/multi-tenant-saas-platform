import { Router } from 'express';
import { subscriptionController } from '../controllers/subscription.controller';
import { authenticate } from '../middlewares/auth';
import { requireRole } from '../middlewares/role';
import { OrgRole } from '../models/Organization';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/subscriptions/current:
 *   get:
 *     summary: Get current subscription for the organization
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-organization-id
 *         required: true
 *         schema:
 *           type: string
 */
router.get('/current', requireRole([OrgRole.OWNER, OrgRole.ADMIN]), subscriptionController.getCurrentSubscription);

/**
 * @swagger
 * /api/subscriptions/checkout:
 *   post:
 *     summary: Create a mock Stripe checkout session to upgrade plan
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-organization-id
 *         required: true
 *         schema:
 *           type: string
 */
router.post('/checkout', requireRole([OrgRole.OWNER]), subscriptionController.createCheckoutSession);

export default router;
