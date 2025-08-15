import { IsInt, IsString, IsNotEmpty } from 'class-validator';

export class CreateMessageDto {
  @IsInt()
  userId: number;

  @IsInt()
  chatRoomId: number;

  @IsString()
  @IsNotEmpty()
  content: string;
}
