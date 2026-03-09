import mongoose, { Schema, Document } from 'mongoose';

export interface ISubscription extends Document {
  organization: mongoose.Types.ObjectId;
  planId: string; // e.g., 'price_free', 'price_pro'
  status: 'active' | 'past_due' | 'canceled' | 'trialing';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
}

const SubscriptionSchema: Schema = new Schema(
  {
    organization: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, unique: true },
    planId: { type: String, required: true, default: 'price_free' },
    status: { type: String, required: true, default: 'active' },
    currentPeriodStart: { type: Date, default: Date.now },
    currentPeriodEnd: { type: Date },
    stripeCustomerId: { type: String },
    stripeSubscriptionId: { type: String },
  },
  { timestamps: true }
);

export const Subscription = mongoose.model<ISubscription>('Subscription', SubscriptionSchema);
