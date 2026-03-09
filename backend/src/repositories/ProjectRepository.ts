import { BaseRepository } from './BaseRepository';
import { Project, IProject } from '../models/Project';

export class ProjectRepository extends BaseRepository<IProject> {
  constructor() {
    super(Project);
  }

  async findByOrganizationId(organizationId: string): Promise<IProject[]> {
    return await this.findMany({ organization: organizationId });
  }
}

export const projectRepository = new ProjectRepository();
