import { IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlightsDto } from './flights.dto';
import { FlightsQueryDto } from './flights.query.dto';

export class ItineraryQueryDto {
  @IsString()
  token: string;

  @IsObject()
  @ValidateNested()
  @Type(() => FlightsQueryDto)
  flights: FlightsQueryDto;
}