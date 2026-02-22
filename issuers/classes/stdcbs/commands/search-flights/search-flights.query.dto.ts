import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum, IsNotEmpty,
  IsOptional, IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { RouteDto } from '../../dto/route.dto';
import { SeatsDto } from '../../dto/seats.dto';
import { ServiceClass } from '../../enum/service-class.enum';
import { DictionaryItemDto } from '../../dto/dictionary-item.dto';
import { ICommandQuery } from '../command-query.interface';

export class SearchFlightsQueryDto implements ICommandQuery {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => RouteDto)
  route: RouteDto[];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => SeatsDto)
  seats: SeatsDto[];

  @IsEnum(ServiceClass)
  @IsOptional()
  serviceClass: ServiceClass;

  @IsOptional()
  @IsBoolean()
  skipConnected?: boolean;

  @IsOptional()
  @IsBoolean()
  eticketsOnly?: boolean;

  @IsOptional()
  @IsBoolean()
  mixedVendors?: boolean;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DictionaryItemDto)
  preferredAirlines?: DictionaryItemDto[];


  @IsString()
  @IsNotEmpty()
  organizationId: string

  constructor() {
   // this.serviceClass = ServiceClass.ALL;
    this.eticketsOnly = true
    this.mixedVendors = true
  }
}
