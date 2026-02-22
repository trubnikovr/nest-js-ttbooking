import { IsNumber, IsString, IsUUID } from 'class-validator';

export class CreateTicketDto {
  @IsString()
  ticketNumber: string;

  @IsString()
  from: string;

  @IsString()
  to: string;

  @IsString()
  flightNumber: string;

  @IsNumber()
  price: number;

  @IsString()
  serviceClass: string;

  @IsString()
  departureDate: string;

  @IsString()
  departureTime: string;

  @IsString()
  arrivalTime: string;

  @IsString()
  status: string;

  @IsString()
  baggage: string;

  @IsString()
  cabinBags: string;

  @IsString()
  passengerName: string;

  @IsString()
  dateOfBirth: string;

  @IsString()
  passportNumber: string;
}
