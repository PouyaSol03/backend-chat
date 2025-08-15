import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MessageService } from '../message/message.service';

@WebSocketGateway({ cors: true })
export class WsGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly jwtService: JwtService,
    private readonly messageService: MessageService
  ) {}

  afterInit(server: Server) {
    // Optionally log or configure here
  }

  async handleConnection(client: Socket) {
    // Authenticate socket on connect (token in query or header)
    const token =
      client.handshake.auth?.token || client.handshake.headers['authorization']?.split(' ')[1];
    try {
      const payload = this.jwtService.verify(token);
      (client as any).user = { userId: payload.sub, username: payload.username };
    } catch {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    // Handle user disconnect logic if needed
  }

  // --- Send Message ---
  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @MessageBody()
    data: { chatRoomId: number; content: string },
    @ConnectedSocket() client: Socket
  ) {
    const user = (client as any).user;
    if (!user) return;
    // Save to DB
    const msg = await this.messageService.sendMessage({
      userId: user.userId,
      chatRoomId: data.chatRoomId,
      content: data.content,
    });
    // Broadcast to all users in the room
    this.server.to(`room_${data.chatRoomId}`).emit('newMessage', msg);
    return msg;
  }

  // --- Join Room ---
  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() data: { chatRoomId: number },
    @ConnectedSocket() client: Socket
  ) {
    client.join(`room_${data.chatRoomId}`);
  }

  // --- Leave Room ---
  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(
    @MessageBody() data: { chatRoomId: number },
    @ConnectedSocket() client: Socket
  ) {
    client.leave(`room_${data.chatRoomId}`);
  }
}
