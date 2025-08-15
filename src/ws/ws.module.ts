import { Module, forwardRef } from '@nestjs/common';
import { WsGateway } from './ws.gateway';
import { JwtModule } from '@nestjs/jwt';
import { MessageModule } from '../message/message.module';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'yourSecretKey',
      signOptions: { expiresIn: '7d' },
    }),
    forwardRef(() => MessageModule), // If MessageService is used in the gateway
  ],
  providers: [WsGateway],
  exports: [WsGateway],
})
export class WsModule {}
