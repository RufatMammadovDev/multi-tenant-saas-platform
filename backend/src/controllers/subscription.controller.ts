import { Request, Response, NextFunction } from 'express';
import { Subscription } from '../models/Subscription';
import { AuthRequest } from '../middlewares/auth';
import { addEmailJob } from '../config/queue';

export class SubscriptionController {
  
  async getCurrentSubscription(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const organizationId = req.headers['x-organization-id'] as string;
      if (!organizationId) {
        return res.status(400).json({ success: false, error: 'Organization ID is required' });
      }

      const subscription = await Subscription.findOne({ organization: organizationId });
      
      if (!subscription) {
        // Return a mock FREE plan if none explicitly created yet
        return res.status(200).json({
          success: true,
          data: { planId: 'price_free', status: 'active' }
        });
      }

      res.status(200).json({ success: true, data: subscription });
    } catch (error) {
      next(error);
    }
  }

  async createCheckoutSession(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { planId } = req.body;
      const organizationId = req.headers['x-organization-id'] as string;

      if (!organizationId || !planId) {
        return res.status(400).json({ success: false, error: 'Missing required fields' });
      }

      // Mocking Stripe Checkout session URL
      const mockCheckoutUrl = `https://checkout.stripe.com/pay/mock_${organizationId}_${planId}`;
      
      // Enqueue job to mock subscription async update in a real world app this is via webhook
      await addEmailJob(req.user.email, 'plan_upgraded', { planId });

      res.status(200).json({ success: true, url: mockCheckoutUrl });
    } catch (error) {
      next(error);
    }
  }
}

export const subscriptionController = new SubscriptionController();
