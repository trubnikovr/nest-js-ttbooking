import { IsEnum, IsInt } from 'class-validator';
import { PassengerType } from '../enum/passenger-type.enum';

export class FareSeatDto {
  @IsEnum(PassengerType)
  passengerType: PassengerType;

  @IsInt()
  count: number;

  @IsInt()
  tarif: number;

  @IsInt()
  taxes: number;

  @IsInt()
  fee_sa: number;

  @IsInt()
  comis_sa: number;

  @IsInt()
  total: number;
}