import { IsString, IsPhoneNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Pouya' })
  @IsOptional()  // Optional field, might be undefined or null
  firstName?: string | null;

  @ApiProperty({ example: 'Smith' })
  @IsOptional()  // Optional field, might be undefined or null
  lastName?: string | null;

  @ApiProperty({ example: '9876543210' })
  @IsPhoneNumber() 
  phoneNumber: string;

  @ApiProperty({ example: '123456' }) // OTP Example
  @IsString()
  otpCode: string;

  @ApiPropertyOptional({ example: 'I love coding.' })
  @IsOptional()  // Optional bio
  bio?: string;

  @ApiPropertyOptional({ example: 'https://mydomain.com/photo.png' })
  @IsOptional()  // Optional profile image
  profileImage?: string;

  @ApiPropertyOptional({ example: 'username123' })  // Optional username
  @IsOptional()  // Username can be undefined or null initially
  username?: string | null; 
}
