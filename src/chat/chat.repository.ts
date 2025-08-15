import {
  Injectable,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatRepository {
  constructor(private prisma: PrismaService) {}

  // --- 1-to-1 Chat ---
  async findPrivateChat(userAId: number, userBId: number) {
    return this.prisma.chatRoom.findFirst({
      where: {
        isGroup: false,
        users: {
          some: { userId: userAId },
        },
        AND: {
          users: {
            some: { userId: userBId },
          },
        },
      },
      include: { users: true, messages: true },
    });
  }

  async createPrivateChat(userAId: number, userBId: number) {
    // Prevent duplicate 1-1 chats
    const existing = await this.findPrivateChat(userAId, userBId);
    if (existing) return existing;

    return this.prisma.chatRoom.create({
      data: {
        isGroup: false,
        users: {
          create: [{ userId: userAId }, { userId: userBId }],
        },
      },
      include: { users: true },
    });
  }

  // --- Group Chat ---
  async createGroupChat(ownerId: number, name: string, memberIds: number[]) {
    if (!name) throw new BadRequestException('Group name required');
    const allIds = Array.from(new Set([ownerId, ...memberIds]));
    if (allIds.length < 3)
      throw new BadRequestException(
        'Group must have at least 3 members (owner + 2)',
      );

    return this.prisma.chatRoom.create({
      data: {
        name,
        isGroup: true,
        ownerId,
        users: { create: allIds.map((userId) => ({ userId })) },
      },
      include: { users: true },
    });
  }

  async addUserToGroup(ownerId: number, chatRoomId: number, userId: number) {
    const room = await this.prisma.chatRoom.findUnique({
      where: { id: chatRoomId },
      select: { isGroup: true, ownerId: true },
    });
    if (!room || !room.isGroup)
      throw new BadRequestException('Group not found');
    if (room.ownerId !== ownerId)
      throw new ForbiddenException('Only group owner can add users');

    const exists = await this.prisma.userChatRoom.findFirst({
      where: { userId, chatRoomId },
    });
    if (exists) throw new BadRequestException('User already in group');

    return this.prisma.userChatRoom.create({ data: { userId, chatRoomId } });
  }

  async usersInRoom(chatRoomId: number) {
    return this.prisma.userChatRoom.findMany({
      where: { chatRoomId },
      include: { user: true },
    });
  }

  async getUserRooms(userId: number) {
    return this.prisma.chatRoom.findMany({
      where: {
        users: { some: { userId } },
      },
      include: {
        users: { include: { user: true } },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1, // latest message
        },
      },
    });
  }
}
