import { IsObject, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { SegmentsDto } from './segments.dto';

export class FlightDto {
  @IsString()
  token: string;

  @IsObject()
  @ValidateNested()
  @Type(() => SegmentsDto)
  segments: SegmentsDto;

}
