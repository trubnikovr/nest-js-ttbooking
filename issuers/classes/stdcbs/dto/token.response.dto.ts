import { IsNotEmpty, IsObject, IsString } from 'class-validator';

export class TokenResponseDto {
  @IsString()
  @IsNotEmpty()
  token: string;

  @IsObject()
  messages: object;
}