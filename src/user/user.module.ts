import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserRepository } from './user.repository';
import { PrismaModule } from '../prisma/prisma.module';
import { OtpModule } from 'src/otp/otp.module';

@Module({
  imports: [OtpModule, PrismaModule],  // Add OtpModule here
  providers: [UserService, UserRepository],
  exports: [UserService],
})
export class UserModule {}
