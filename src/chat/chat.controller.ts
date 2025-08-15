import { Controller, Post, Body, Param, Get } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  // 1-1 chat between two users
  @Post('private')
  createPrivate(@Body() body: { userAId: number; userBId: number }) {
    return this.chatService.createPrivateChat(body.userAId, body.userBId);
  }

  // Create group (owner + at least 2 others)
  @Post('group')
  createGroup(
    @Body() body: { ownerId: number; name: string; memberIds: number[] },
  ) {
    return this.chatService.createGroupChat(
      body.ownerId,
      body.name,
      body.memberIds,
    );
  }

  // Add user to group (owner only)
  @Post('group/:groupId/add-user')
  addUser(
    @Param('groupId') groupId: string,
    @Body() body: { ownerId: number; userId: number },
  ) {
    return this.chatService.addUserToGroup(
      body.ownerId,
      Number(groupId),
      body.userId,
    );
  }

  // List users in room
  @Get('room/:roomId/users')
  usersInRoom(@Param('roomId') roomId: string) {
    return this.chatService.usersInRoom(Number(roomId));
  }

  @Get('user/:userId/rooms')
  getUserRooms(@Param('userId') userId: string) {
    return this.chatService.getUserRooms(Number(userId));
  }
}
