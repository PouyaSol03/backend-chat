import { Injectable } from '@nestjs/common';
import { MessageRepository } from './message.repository';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class MessageService {
  constructor(private readonly messageRepo: MessageRepository) {}

  async sendMessage(dto: CreateMessageDto) {
    return this.messageRepo.createMessage({
      content: dto.content,
      user: { connect: { id: dto.userId } },
      chatRoom: { connect: { id: dto.chatRoomId } },
    });
  }

  async getMessagesForRoom(chatRoomId: number, take = 50, skip = 0) {
    return this.messageRepo.getMessagesForRoom(chatRoomId, take, skip);
  }
}
