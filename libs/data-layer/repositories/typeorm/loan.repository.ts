import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LoanEntity } from '../../entities/typeorm/loan.entity';

@Injectable()
export class LoanRepository {
    constructor(
        @InjectRepository(LoanEntity)
        private readonly repository: Repository<LoanEntity>,
    ) {}

    create(loan: Partial<LoanEntity>): LoanEntity {
        return this.repository.create(loan);
    }

    async save(loan: LoanEntity): Promise<LoanEntity> {
        return this.repository.save(loan);
    }

    async findById(id: number): Promise<LoanEntity | null> {
        return this.repository.findOne({ where: { id } });
    }

    async findAll(): Promise<LoanEntity[]> {
        return this.repository.find();
    }
}
