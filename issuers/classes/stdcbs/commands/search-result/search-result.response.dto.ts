import { Type } from 'class-transformer';
import { IsNotEmptyObject, IsObject, IsString, ValidateNested } from 'class-validator';
import { FlightsGroupDto } from '../../dto/flights-group.dto';

export class SearchResultResponseDto {
  @IsString()
  token: string;

  @IsObject()
  messages: object;

  @ValidateNested()
  @Type(() => FlightsGroupDto)
  flightsGroup: FlightsGroupDto;
}