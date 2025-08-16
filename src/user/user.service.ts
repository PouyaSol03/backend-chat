import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { OtpService } from '../otp/otp.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRepository } from './user.repository';
import { Prisma, User } from '@prisma/client';  // Prisma types
import { LoginDto } from 'src/auth/dto/login.dto';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly otpService: OtpService,  // Inject OTP Service
  ) {}

  // Create user with just phone number and OTP
  async createUser(dto: CreateUserDto): Promise<User> {
    // Check if the phone number already exists
    const existingUser = await this.userRepository.findByPhoneNumber(dto.phoneNumber);
    if (existingUser) {
      throw new ConflictException('Phone number already registered');
    }

    // Create the user with phone number and OTP code
    const userData: Prisma.UserCreateInput = {
      phoneNumber: dto.phoneNumber,
      otpCode: dto.otpCode,
      firstName: dto.firstName ?? null,   // Nullable if undefined
      lastName: dto.lastName ?? null,     // Nullable if undefined
      username: dto.username ?? null,     // Nullable if undefined
      bio: dto.bio ?? null,               // If undefined, set to null
      profileImage: dto.profileImage ?? null, // If undefined, set to null
    };

    return this.userRepository.createUser(userData);
  }

  // Register user with OTP verification
  async register(dto: CreateUserDto) {
    const { phoneNumber, otpCode } = dto;

    // Verify OTP first
    const otpValid = await this.otpService.verifyOtp(phoneNumber, otpCode);
    if (!otpValid) {
      throw new ConflictException('Invalid OTP code');
    }

    // Check if phone number already exists
    const existingUser = await this.userRepository.findByPhoneNumber(phoneNumber);
    if (existingUser) {
      throw new ConflictException('Phone number already registered');
    }

    // Create the user with just phone number and OTP
    return this.createUser(dto);
  }

  // Find user by phone number
  async findByPhoneNumber(phoneNumber: string): Promise<User | null> {
    return this.userRepository.findByPhoneNumber(phoneNumber);
  }

  // Update user profile (after registration)
  async updateUserProfile(userId: number, profileData: Prisma.UserUpdateInput): Promise<User> {
    return this.userRepository.updateUser(userId, profileData);
  }
}
