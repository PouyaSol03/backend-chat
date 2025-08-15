import { IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Pouya' })
  firstName: string;

  @ApiProperty({ example: 'Smith' })
  lastName: string;

  @ApiProperty({ example: 'username123' })
  username: string;

  @ApiProperty({ minLength: 6 })
  password: string;

  @ApiPropertyOptional({ example: 'I love coding.' })
  bio?: string;

  @ApiPropertyOptional({ example: 'https://mydomain.com/photo.png' })
  profileImage?: string;
}