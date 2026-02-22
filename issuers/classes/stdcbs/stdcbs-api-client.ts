import { Injectable } from '@nestjs/common';
import { StdcbsBookingService } from './stdcbs.booking.service';
import { StdcbsFlightsService } from './stdcbs.flights.service';
import { StdcbsPaymentService } from './stdcbs.payment.service';

@Injectable()
export class StdcbsApiClient {
  constructor(
    private readonly bookingService: StdcbsBookingService,
    private readonly flightsService: StdcbsFlightsService,
    private readonly paymentService: StdcbsPaymentService,
  ) {}

  get booking(): StdcbsBookingService {
    return this.bookingService
  }

  get flights() : StdcbsFlightsService {
    return this.flightsService
  }

  get payment(): StdcbsPaymentService {
    return this.paymentService
  }
}