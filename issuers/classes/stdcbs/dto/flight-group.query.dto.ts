import { IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ItinerariesQueryDto } from './itineraries.query.dto';

export class FlightGroupQueryDto {
  @IsString()
  token: string | number;

  @IsObject()
  @ValidateNested()
  @Type(() => ItinerariesQueryDto)
  itineraries: ItinerariesQueryDto;
}
