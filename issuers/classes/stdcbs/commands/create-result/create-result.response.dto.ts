import { Type } from 'class-transformer';
import { IsDate, IsNotEmptyObject, IsObject, IsString, ValidateNested } from 'class-validator';
import { BookingFileDto } from '../../dto/booking-file.dto';

export class CreateResultResponseDto {
  @IsString()
  token: string;

  @IsObject()
  messages: object;

  @ValidateNested()
  @Type(() => BookingFileDto)
  bookingFile: BookingFileDto;
}