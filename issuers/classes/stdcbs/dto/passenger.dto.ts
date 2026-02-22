import { Type } from 'class-transformer';
import { IsEnum, ValidateNested } from 'class-validator';
import { PassportDto } from './passport.dto';
import { PassengerType } from '../enum/passenger-type.enum';


export class PassengerDto {
  @ValidateNested()
  @Type(() => PassportDto)
  passport: PassportDto;

  @IsEnum(PassengerType)
  type: PassengerType;

  phoneType: string;

  phoneNumber: string;

  countryCode: string;

  areaCode: string;
}