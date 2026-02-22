import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { DictionaryItemDto } from './dictionary-item.dto';
import { PassportType } from '../enum/passport-type.enum';
import { Gender } from '../enum/gender.enum';

export class PassportDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  middleName: string;

  @ValidateNested()
  @Type(() => DictionaryItemDto)
  citizenship: DictionaryItemDto;

  @IsDate()
  @Type(()=> Date)
  issued: Date;

  @IsDate()
  @Type(()=> Date)
  expired: Date;

  @IsString()
  @IsNotEmpty()
  number: string;

  @IsEnum(PassportType)
  type: PassportType;

  @IsDate()
  @Type(()=> Date)
  birthday: Date;

  @IsEnum(Gender)
  gender: Gender;
}
