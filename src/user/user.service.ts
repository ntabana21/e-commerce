import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
    constructor(
      @InjectRepository(User)
      private userRepository: Repository<User>,
    ){}

    async createUser(user: Partial<User>): Promise<User>{
      const createUser= this.userRepository.create(user);
      return this.userRepository.save(createUser);
    }

    async findByEmail(email: string): Promise<User | null>{
      return this.userRepository.findOne({where: {email}})
    }

    async findById(id: string): Promise<User | null>{
      return this.userRepository.findOne({where: {id}});
    }
}
