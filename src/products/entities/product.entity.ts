import { User } from "src/user/entities/user.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    productName: string;

    @Column()
    productPrice: string;

    @Column()
    productDescription: string;

    @ManyToOne(() => User, { nullable: false })
    creator: User;

}
