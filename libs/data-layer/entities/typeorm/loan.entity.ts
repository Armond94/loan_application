import { Entity, PrimaryGeneratedColumn, Column, Generated } from 'typeorm';

@Entity('loan')
export class LoanEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Generated('uuid')
    @Column({type: 'varchar', nullable: false, unique: true})
    uuid: string

    @Column({ type: 'varchar', length: 1024, nullable: false })
    applicantName: string;

    @Column({ type: 'varchar', length: 1024, nullable: false })
    address: string;

    @Column({ type: 'varchar', length: 1024, nullable: false })
    reason: string;

    @Column({ type: 'int', nullable: true })
    crimeGrade: number | null;

    @Column({ type: 'int', nullable: false })
    creditScore: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
    monthlyIncome: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
    requestedAmount: number;

    @Column({ type: 'int', nullable: false })
    loanTermMonths: number;

    @Column({ type: 'boolean', nullable: false })
    eligible: boolean;
}
