import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FareSeatDto } from './fare-seat.dto';

export class FareSeatsDto {
@IsArray()
@ArrayMinSize(1)
@ValidateNested({ each: true })
@Type(() => FareSeatDto)
  fareSeat: FareSeatDto[];
}