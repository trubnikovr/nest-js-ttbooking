import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsDate, IsEnum, IsNotEmptyObject, IsObject, IsString, ValidateNested } from 'class-validator';
import { DictionaryItemDto } from './dictionary-item.dto';
import { PassengerDto } from './passenger.dto';
import { SegmentsDto } from './segments.dto';
import { FaresDto } from './fares.dto';
import { AirTicketStatus } from '../enum/air-ticket-status.enum';
import { ItinerariesDto } from '@modules/order-flight/issuers/classes/stdcbs/dto/itineraries.dto';


export class AirTicketDto {
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  carrier: DictionaryItemDto;

  @IsBoolean()
  eticket: boolean;

  @IsDate()
  @Type(() => Date)
  issueDate: Date;


  @Type(() => ItinerariesDto)
  itineraries: ItinerariesDto;

  @IsString()
  recordLocator: string;

  @IsString()
  regLocator: string;

  @IsEnum(AirTicketStatus)
  status: AirTicketStatus;

  @IsString()
  number: string;

  @IsString()
  exchangeNumber: string;

  @ValidateNested()
  @Type(() => PassengerDto)
  passenger: PassengerDto;

  @ValidateNested()
  @Type(() => SegmentsDto)
  segments: SegmentsDto;

  @ValidateNested()
  @Type(() => FaresDto)
  fares: FaresDto;
}
