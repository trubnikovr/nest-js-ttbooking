import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsDate, IsEnum, IsNotEmptyObject, IsObject, IsString, ValidateNested } from 'class-validator';
import { ReservationsDto } from './reservations.dto';
import { CustomerDto } from './customer.dto';
import { BookingFileStatus } from '../enum/booking-file-status.enum';
import { PaymentType } from '../enum/payment-type.enum';
import { ProductsDto } from '@modules/order-flight/issuers/classes/stdcbs/dto/products.dto';
import { AirTicketDto } from '@modules/order-flight/issuers/classes/stdcbs/dto/air-ticket.dto';

export class BookingFileDto {
  @IsString()
  token: string;

  @ValidateNested()
  @Type(() => ReservationsDto)
  reservations: ReservationsDto;

  @IsDate()
  @Type(() => Date)
  createDate: Date;

  @IsEnum(BookingFileStatus)
  status: BookingFileStatus;

  @IsEnum(PaymentType)
  paymentType: PaymentType;

  @IsObject()
  documents: object;

  @ValidateNested()
  @Type(() => CustomerDto)
  customer: CustomerDto;

  resume: ResumeDto
}

export class ResumeDto {

  @Type(() => BookingFileProductsDto)
  products: BookingFileProductsDto[];
}
export class BookingFileProductsDto {
  ticket: string
}

