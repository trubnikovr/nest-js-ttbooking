import { IsInt, IsString } from 'class-validator';

export class BaggageDto {
  @IsString()
  type: string;

  @IsInt()
  allow: number;

  @IsString()
  value: string;
}
