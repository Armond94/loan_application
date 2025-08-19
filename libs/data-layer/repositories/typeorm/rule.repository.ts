import { Repository, In } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RuleEntity } from '../../entities/typeorm/rule.entity';

@Injectable()
export class RuleRepository {
    constructor(
        @InjectRepository(RuleEntity)
        private readonly repository: Repository<RuleEntity>,
    ) {}

    create(rule: Partial<RuleEntity>[]): RuleEntity[] {
        return this.repository.create(rule);
    }

    async save(rule: RuleEntity[]): Promise<RuleEntity[]> {
        return this.repository.save(rule);
    }

    async findAll(): Promise<RuleEntity[]> {
        return this.repository.find();
    }

    async findManyByFormulas(formulas: string[]): Promise<RuleEntity[]> {
        return this.repository.find({
            where: { formula: In(formulas) }
        });
    }
}
