import { Type } from 'class-transformer';
import { IsNotEmptyObject, IsObject, IsString, ValidateNested } from 'class-validator';
import { BookingFileDto } from './booking-file.dto';

export class BookingResponseDto {
  @IsString()
  token: string;

  @IsObject()
  messages: any;

  @ValidateNested()
  @Type(() => BookingFileDto)
  bookingFile: BookingFileDto;
}
