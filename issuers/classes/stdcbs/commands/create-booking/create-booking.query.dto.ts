import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsNotEmptyObject,
  IsObject,
  IsString,
  ValidateNested
} from 'class-validator';
import { CustomerDto } from '../../dto/customer.dto';
import { PassengerDto } from '../../dto/passenger.dto';
import { FlightsGroupQueryDto } from '../../dto/flights-group.query.dto';
export class PassengersWrapper {
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => PassengerDto)
  passenger: PassengerDto[];
}
export class CreateBookingQueryDto {
  @IsString()
  token: string;

  @ValidateNested()
  @Type(() => FlightsGroupQueryDto)
  flightsGroup: FlightsGroupQueryDto;

  @ValidateNested()
  @Type(() => CustomerDto)
  customer: CustomerDto;

  @ValidateNested()
  @Type(() => PassengersWrapper)
  passengers: PassengersWrapper;


  @IsString()
  @IsNotEmpty()
  organizationId: string
}
