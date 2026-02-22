import { IsBoolean, IsDate, IsEnum, IsInt, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { BaggageDto } from './baggage.dto';
import { DictionaryItemDto } from './dictionary-item.dto';
import { ServiceClass } from '../enum/service-class.enum';

export class SegmentDto {
  @IsString()
  token: string;

  @IsEnum(ServiceClass)
  serviceClass: ServiceClass;

  @IsString()
  bookingClass: string;

  @IsString()
  fareBasis: string;

  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  carrier: DictionaryItemDto;

  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  equipment: DictionaryItemDto;

  @IsString()
  methLocomotion: string;

  @IsDate()
  @Type(() => Date)
  dateBegin: Date;

  @IsDate()
  @Type(() => Date)
  dateEnd: Date;

  @IsString()
  flightNumber: string;

  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  locationBegin: DictionaryItemDto;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  cityBegin?: DictionaryItemDto;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  countryBegin?: DictionaryItemDto;

  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  locationEnd: DictionaryItemDto;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  cityEnd?: DictionaryItemDto;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DictionaryItemDto)
  countryEnd?: DictionaryItemDto;

  @IsString()
  terminalBegin: string;

  @IsString()
  terminalEnd: string;

  @IsBoolean()
  starting: boolean;

  @IsBoolean()
  connected: boolean;

  @IsInt()
  travelDuration: number;

  @IsObject()
  @ValidateNested()
  @Type(() => BaggageDto)
  baggage: BaggageDto;

  @IsString()
  regLocator: string;
}