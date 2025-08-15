import { IsString, IsNotEmpty, IsArray, ArrayMinSize, IsInt } from 'class-validator';

export class CreateChatRoomDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  ownerId: number;

  @IsArray()
  @ArrayMinSize(2, { message: 'At least 2 member user IDs are required for group chat' })
  @IsInt({ each: true })
  memberIds: number[];
}
