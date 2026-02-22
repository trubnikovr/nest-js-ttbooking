import { IsBoolean, IsDate, IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { DictionaryItemDto } from './dictionary-item.dto';
import { ItinerariesDto } from './itineraries.dto';
import { FaresDto } from './fares.dto';

export class FlightGroupDto {
  @IsString()
  token: string;

  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  carrier: DictionaryItemDto;

  @IsBoolean()
  eticket: boolean;

  @IsBoolean()
  latinRegistration: boolean;

  @IsDate()
  @Type(() => Date)
  timeLimit: Date;

  @IsString()
  gds: string;

  @IsObject()
  @ValidateNested()
  @Type(() => ItinerariesDto)
  itineraries: ItinerariesDto;

  @IsObject()
  @ValidateNested()
  @Type(() => FaresDto)
  fares: FaresDto;

  closed: boolean
}
