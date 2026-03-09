import mongoose, { Schema, Document } from 'mongoose';

export enum OrgRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
}

export interface IOrgMember {
  user: mongoose.Types.ObjectId;
  role: OrgRole;
  joinedAt: Date;
}

export interface IOrganization extends Document {
  name: string;
  slug: string;
  members: IOrgMember[];
  subscriptionTier: 'FREE' | 'PRO' | 'ENTERPRISE';
  createdAt: Date;
  updatedAt: Date;
}

const OrganizationSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    members: [
      {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        role: { type: String, enum: Object.values(OrgRole), default: OrgRole.MEMBER },
        joinedAt: { type: Date, default: Date.now },
      },
    ],
    subscriptionTier: {
      type: String,
      enum: ['FREE', 'PRO', 'ENTERPRISE'],
      default: 'FREE',
    },
  },
  { timestamps: true }
);

export const Organization = mongoose.model<IOrganization>('Organization', OrganizationSchema);
