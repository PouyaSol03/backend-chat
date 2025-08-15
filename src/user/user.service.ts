import { Injectable, ConflictException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from '@prisma/client';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findByUsername(username);
  }

  async register(dto: CreateUserDto) {
    const exists = await this.userRepository.findByUsername(dto.username);
    if (exists) throw new ConflictException('Username already taken');

    const hash = await bcrypt.hash(dto.password, 10);
    return this.userRepository.createUser({
      firstName: dto.firstName,
      lastName: dto.lastName,
      username: dto.username,
      password: hash,
      bio: dto.bio,
      profileImage: dto.profileImage,
      // createdAt is auto-set, don’t include id or createdAt!
    });
  }

  async validateUser(username: string, password: string) {
    const user = await this.userRepository.findByUsername(username);
    if (!user) return null;
    const isMatch = await bcrypt.compare(password, user.password);
    return isMatch ? user : null;
  }
}
