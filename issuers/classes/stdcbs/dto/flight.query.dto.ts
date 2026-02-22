import { IsString } from 'class-validator';

export class FlightQueryDto {
  @IsString()
  token: string;
}