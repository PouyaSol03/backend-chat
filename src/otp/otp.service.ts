import { Injectable, BadRequestException } from '@nestjs/common';
import { MessageWay, isMessageWayError } from 'messageway';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class OtpService {
  private otp: MessageWay;

  constructor() {
    const apiKey = process.env.SMS_API_KEY;
    if (!apiKey) {
      throw new Error('SMS_API_KEY is not defined in .env');
    }
    this.otp = new MessageWay(apiKey);
  }

  // Send OTP to the phone number using MessageWay
  async sendOtp(phoneNumber: string): Promise<string> {
    try {
      const referenceID = await this.otp.sendSMS({
        mobile: phoneNumber,
        templateID: 16505,
        params: ['code'],
        length: 6
      });
      return referenceID; // Return the reference ID for tracking
    } catch (error) {
      console.error('Error sending OTP:', error);
      if (isMessageWayError(error)) {
        throw new BadRequestException(`Error ${error.code}: ${error.message}`);
      }
      throw new BadRequestException('Failed to send OTP');
    }
  }

  // Verify OTP code
  async verifyOtp(phoneNumber: string, otpCode: string): Promise<boolean> {
    try {
      // Try verifying the OTP using the MessageWay API
      const response = await this.otp.verify({
        mobile: phoneNumber,
        otp: otpCode,
      });
      console.log('OTP Verification Response:', response);
      // If no error is thrown, OTP is considered valid
      return true;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      if (isMessageWayError(error)) {
        throw new BadRequestException(`Error ${error.code}: ${error.message}`);
      }
      // If an error occurs (like invalid OTP), throw an exception
      throw new BadRequestException('Failed to verify OTP');
    }
  }
}
