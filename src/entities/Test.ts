import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("testnha")
export class Test {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({type: 'varchar', default: "hehe" })
    data: string
}