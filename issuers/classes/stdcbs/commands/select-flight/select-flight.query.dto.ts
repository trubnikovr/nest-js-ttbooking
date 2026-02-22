import { IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlightsGroupQueryDto } from '../../dto/flights-group.query.dto';

export class SelectFlightQueryDto {
  @IsString()
  token: string;

  @ValidateNested()
  @Type(() => FlightsGroupQueryDto)
  flightsGroup: FlightsGroupQueryDto; //  This should match the structure expected by the API

  @IsString()
  @IsNotEmpty()
  organizationId: string
}
