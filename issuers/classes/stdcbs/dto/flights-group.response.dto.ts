import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlightGroupDto } from './flight-group.dto';

export class FlightsGroupResponseDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => FlightGroupDto)
  flightGroup: FlightGroupDto[];
}