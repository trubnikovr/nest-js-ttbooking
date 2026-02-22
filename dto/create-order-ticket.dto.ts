import { IsUUID, IsEnum, IsArray, ValidateNested, IsString } from 'class-validator';
import { Issuer, OrderTicketStatus } from '../../../shared/types/FlightType';
import { Type } from 'class-transformer';
import { CreateTicketDto } from './create-ticket.dto'; // Импорт DTO для билета

export class CreateOrderTicketDto {
  @IsUUID()
  userId: string;

  @IsEnum(OrderTicketStatus)
  status: OrderTicketStatus;

  @IsString()
  bookingToken: string

  @IsString()
  organizationId?: string

  @IsEnum(Issuer)
  issuer: Issuer

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTicketDto)
  tickets?: CreateTicketDto[]; // Добавляем массив DTO для билетов
}
