import { Injectable } from '@nestjs/common';
import { dbManager } from './config/dbManager';
import { InjectRepository } from '@nestjs/typeorm';
import { Test } from './entities/Test';
import { Repository } from 'typeorm';

@Injectable()
export class AppService {
  constructor (
    @InjectRepository(Test)
    private TestRepositor: Repository<Test>
  ) {}

  async getHello() {
    // return await this.TestRepositor.find()
    return dbManager.safeQuery(async () => await this.TestRepositor.find())
  }
}
