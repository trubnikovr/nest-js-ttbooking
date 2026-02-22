import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlightGroupQueryDto } from './flight-group.query.dto';

export class FlightsGroupQueryDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => FlightGroupQueryDto)
  flightGroup: FlightGroupQueryDto[];
}