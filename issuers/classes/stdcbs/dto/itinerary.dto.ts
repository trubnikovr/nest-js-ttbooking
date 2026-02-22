import { IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlightsDto } from './flights.dto';

export class ItineraryDto {
  @IsString()
  token: string;

  @IsObject()
  @ValidateNested()
  @Type(() => FlightsDto)
  flights: FlightsDto;
}