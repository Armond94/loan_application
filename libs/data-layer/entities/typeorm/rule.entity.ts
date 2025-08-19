import {Entity, PrimaryGeneratedColumn, Column, Generated} from 'typeorm';

@Entity('rule')
export class RuleEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Generated('uuid')
    @Column({type: 'varchar', nullable: false, unique: true})
    uuid: string

    @Column({ type: 'text', nullable: false })
    formula: string;

    @Column({ type: 'text', nullable: false })
    failReason: string;
}
