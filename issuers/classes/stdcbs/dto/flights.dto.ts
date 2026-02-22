import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlightDto } from './flight.dto';

export class FlightsDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => FlightDto)
  flight: FlightDto[];

  segments: { segment: FlightDto[] } | null = null
}
