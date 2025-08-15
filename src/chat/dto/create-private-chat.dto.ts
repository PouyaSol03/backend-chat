import { IsInt } from 'class-validator';

export class CreatePrivateChatDto {
  @IsInt()
  userAId: number;

  @IsInt()
  userBId: number;
}
