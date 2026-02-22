import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { AirTicketDto } from './air-ticket.dto';

export class ProductsDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => AirTicketDto)
  airTicket: AirTicketDto[];
}