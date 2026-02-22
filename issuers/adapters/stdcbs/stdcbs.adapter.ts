import { TicketIssuer } from '@modules/order-flight/issuers/ticket-issuer.abstract';
import { Injectable } from '@nestjs/common';
import { FlightsService } from '@modules/order-flight/issuers/interfaces/flights.interface';
import { BookingService } from '@modules/order-flight/issuers/interfaces/booking.interface';
import { PaymentService } from '@modules/order-flight/issuers/interfaces/payment.interface';
import { StdcbsBookingAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs-booking.adapter';
import { StdcbsFlightsAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs-flights.adapter';
import { StdcbsPaymentAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs-payment.adapter';


@Injectable()
export class StdcbsAdapter extends TicketIssuer {

  // change to factory
  constructor(
    private readonly _bookingService: StdcbsBookingAdapter,
    private readonly _flightsService: StdcbsFlightsAdapter,
    private readonly _paymentService: StdcbsPaymentAdapter
  ) {
    super();
  }

  bookingService(): BookingService {
    return this._bookingService
  }

  flightsService(): FlightsService {
    return this._flightsService
  }

  paymentService(): PaymentService {
    return this._paymentService
  }
}
