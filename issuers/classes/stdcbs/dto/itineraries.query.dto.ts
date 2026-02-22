import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ItineraryDto } from './itinerary.dto';
import { ItineraryQueryDto } from './itinerary.query.dto';

export class ItinerariesQueryDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ItineraryQueryDto)
  itinerary: ItineraryQueryDto[];
}