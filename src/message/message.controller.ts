import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  sendMessage(@Body() dto: CreateMessageDto) {
    return this.messageService.sendMessage(dto);
  }

  @Get('room/:chatRoomId')
  getMessages(
    @Param('chatRoomId') chatRoomId: string,
    @Query('take') take = '50',
    @Query('skip') skip = '0',
  ) {
    return this.messageService.getMessagesForRoom(
      Number(chatRoomId),
      Number(take),
      Number(skip),
    );
  }
}
