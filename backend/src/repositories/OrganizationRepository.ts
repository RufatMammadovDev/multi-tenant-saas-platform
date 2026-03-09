import { BaseRepository } from './BaseRepository';
import { Organization, IOrganization } from '../models/Organization';

export class OrganizationRepository extends BaseRepository<IOrganization> {
  constructor() {
    super(Organization);
  }

  async findBySlug(slug: string): Promise<IOrganization | null> {
    return await this.findOne({ slug });
  }

  async findByUserId(userId: string): Promise<IOrganization[]> {
    return await this.findMany({ 'members.user': userId });
  }
}

export const organizationRepository = new OrganizationRepository();
