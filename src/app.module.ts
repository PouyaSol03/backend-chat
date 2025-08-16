import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { MessageModule } from './message/message.module';
import { WsModule } from './ws/ws.module';
import { OtpModule } from './otp/otp.module';

@Module({
  imports: [
    PrismaModule,
    UserModule,
    AuthModule,
    ChatModule,
    MessageModule,
    WsModule,
    OtpModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
