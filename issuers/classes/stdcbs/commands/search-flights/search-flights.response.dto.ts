import { Type } from 'class-transformer';
import {
  IsObject,
  IsString,
  ValidateNested,
} from 'class-validator';
import { FlightsGroupDto } from '../../dto/flights-group.dto';
import { ICommandResponse } from '../command-response.interface';


export class SearchFlightsResponseDto implements ICommandResponse {
  @IsString()
  token: string;

  @IsObject()
  messages: any;

  @IsObject()
  @ValidateNested()
  @Type(() => FlightsGroupDto)
  flightsGroup: FlightsGroupDto;
}
