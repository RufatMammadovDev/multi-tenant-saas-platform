import mongoose, { Schema, Document } from 'mongoose';

export interface IApiKey extends Document {
  keyHash: string;
  name: string;
  organization: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  lastUsedAt?: Date;
  expiresAt?: Date;
  status: 'ACTIVE' | 'REVOKED';
  createdAt: Date;
}

const ApiKeySchema: Schema = new Schema(
  {
    keyHash: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    organization: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    lastUsedAt: { type: Date },
    expiresAt: { type: Date },
    status: { type: String, enum: ['ACTIVE', 'REVOKED'], default: 'ACTIVE' },
  },
  { timestamps: true }
);

export const ApiKey = mongoose.model<IApiKey>('ApiKey', ApiKeySchema);
