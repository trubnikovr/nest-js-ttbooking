import { IsEnum, IsInt } from 'class-validator';
import { PassengerType } from '../enum/passenger-type.enum';

export class SeatsDto {
  @IsInt()
  count: number;

  @IsEnum(PassengerType)
  passengerType: PassengerType;
}