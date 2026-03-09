import mongoose, { Model, Document, UpdateQuery } from 'mongoose';

export class BaseRepository<T extends Document> {
  constructor(protected readonly model: Model<T>) {}

  async create(data: Partial<T>): Promise<T> {
    const item = new this.model(data);
    return await item.save();
  }

  async findById(id: string): Promise<T | null> {
    return await this.model.findById(id).exec();
  }

  async findOne(filter: Record<string, any>): Promise<T | null> {
    return await this.model.findOne(filter).exec();
  }

  async findMany(filter: Record<string, any>, limit = 0): Promise<T[]> {
    return limit > 0
      ? await this.model.find(filter).limit(limit).exec()
      : await this.model.find(filter).exec();
  }

  async update(id: string, updateData: UpdateQuery<T>): Promise<T | null> {
    return await this.model.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
