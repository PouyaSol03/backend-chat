import { Module } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageController } from './message.controller';
import { MessageRepository } from './message.repository';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [MessageService, MessageRepository],
  controllers: [MessageController],
  exports: [MessageService, MessageRepository],
})
export class MessageModule {}
