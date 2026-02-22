import { FlightsService } from '@modules/order-flight/issuers/interfaces/flights.interface';
import { BookingService } from '@modules/order-flight/issuers/interfaces/booking.interface';
import { PaymentService } from '@modules/order-flight/issuers/interfaces/payment.interface';

export abstract class TicketIssuer {
  abstract flightsService(): FlightsService;

  abstract bookingService(): BookingService;

  abstract paymentService(): PaymentService;
}
