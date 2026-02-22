import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlightQueryDto } from './flight.query.dto';

export class FlightsQueryDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => FlightQueryDto)
  flight: FlightQueryDto[];
}