import { IsNotEmpty, IsString } from 'class-validator';

export class TokenQueryDto {
  @IsString()
  @IsNotEmpty()
  token: string;

  @IsString()
  @IsNotEmpty()
  organizationId: string
}
