import { IsString, IsPhoneNumber } from 'class-validator';

export class LoginDto {
  @IsPhoneNumber()
  phoneNumber: string;  // User's phone number

  @IsString()
  otpCode: string;  // OTP code entered by user
}
