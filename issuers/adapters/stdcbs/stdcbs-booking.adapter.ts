import { BookingService } from '@modules/order-flight/issuers/interfaces/booking.interface';
import { Injectable } from '@nestjs/common';
import { StdcbsBookingService } from '@modules/order-flight/issuers/classes/stdcbs/stdcbs.booking.service';
import { CreateBRQueryDto } from '@modules/order-flight/issuers/classes/stdcbs/commands/create-br/create-br.query.dto';
import { SearchResultService } from '@modules/order-flight/search-result.service';

@Injectable()
export class StdcbsBookingAdapter implements BookingService {
  constructor(
    private readonly stdcbsBookingService: StdcbsBookingService,
    private readonly searchResultService: SearchResultService,
  ) {
  }

  async create(query: CreateBRQueryDto) {
    const result = await this.stdcbsBookingService.createBR(query)
    await this.searchResultService.updateBookingResponseByToken(query.token, result)
    return result;
  }

  async getResults(bookingId: string, organizationId: string) {
    return this.stdcbsBookingService.createResult({ token: bookingId, organizationId });
  }

  async getDetails(bookingId: string, organizationId: string, type: 'order' | 'create' | 'status' = 'order' ) {

    const query = { token: bookingId };

    switch (type) {
      case 'order':
        return this.stdcbsBookingService.displayOrder({...query, organizationId});
      case 'create':
        return this.stdcbsBookingService.displayCreate({...query, organizationId});
      case 'status':
        return this.stdcbsBookingService.displayStatus({...query, organizationId});
    }
  }

  async getTickets(bookingId: string, organizationId: string) {
    return this.stdcbsBookingService.displayTickets({ token: bookingId, organizationId });
  }


  async updateStatus(bookingId: string, organizationId: string) {
    return this.stdcbsBookingService.loadBooking({ token: bookingId, organizationId });
  }

  async cancel(bookingId: string, organizationId: string) {
    return this.stdcbsBookingService.cancelBooking({ token: bookingId, organizationId });
  }
}
