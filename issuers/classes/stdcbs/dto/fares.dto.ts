import { IsObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FareSeatsDto } from './fare-seats.dto';
import { FareTotalDto } from './fare-total.dto';

export class FaresDto {
  @IsObject()
  fareDesc: object;

  @IsObject()
  @ValidateNested()
  @Type(() => FareSeatsDto)
  fareSeats: FareSeatsDto;

  @IsObject()
  @ValidateNested()
  @Type(() => FareTotalDto)
  fareTotal: FareTotalDto;
}