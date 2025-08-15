import { Injectable } from '@nestjs/common';
import { ChatRepository } from './chat.repository';

@Injectable()
export class ChatService {
  constructor(private readonly repo: ChatRepository) {}

  createPrivateChat(userAId: number, userBId: number) {
    return this.repo.createPrivateChat(userAId, userBId);
  }

  createGroupChat(ownerId: number, name: string, memberIds: number[]) {
    return this.repo.createGroupChat(ownerId, name, memberIds);
  }

  addUserToGroup(ownerId: number, chatRoomId: number, userId: number) {
    return this.repo.addUserToGroup(ownerId, chatRoomId, userId);
  }

  usersInRoom(chatRoomId: number) {
    return this.repo.usersInRoom(chatRoomId);
  }

  getUserRooms(userId: number) {
    return this.repo.getUserRooms(userId);
  }
}
