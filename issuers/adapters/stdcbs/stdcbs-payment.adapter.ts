import { Injectable } from '@nestjs/common';
import { PaymentService } from '@modules/order-flight/issuers/interfaces/payment.interface';
import { StdcbsPaymentService } from '@modules/order-flight/issuers/classes/stdcbs/stdcbs.payment.service';

@Injectable()
export class StdcbsPaymentAdapter implements PaymentService {
  constructor(
    private readonly stdcbsPaymentService: StdcbsPaymentService,
  ) {
  }

  async selectMethod(bookingId: string, organizationId: string) {
    return this.stdcbsPaymentService.selectFOP(
      {
        token: bookingId,
        organizationId
      },
    );
  }

  async issueTickets(bookingId: string, organizationId: string) {
    return this.stdcbsPaymentService.issueTickets({
      token: bookingId,
      organizationId
    });
  }

  async payWithDeposit(bookingId: string, organizationId: string) {
    return this.stdcbsPaymentService.payDeposit({
      token: bookingId,
      organizationId
    });
  }
}
