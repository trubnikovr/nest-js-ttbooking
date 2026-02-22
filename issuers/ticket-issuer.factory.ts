import { Injectable, Scope } from '@nestjs/common';
import { TicketIssuer } from '@modules/order-flight/issuers/ticket-issuer.abstract';
import { StdcbsAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs.adapter';
import { Issuer } from '../../../shared/types/FlightType';
@Injectable()
export class TicketIssuerFactory {

  constructor(
    public readonly stdcbsAdapter: StdcbsAdapter,
  ) {
  }

  createClient(issuer: Issuer): TicketIssuer {
    switch (issuer) {
      case Issuer.TTBOOKING:
        return this.stdcbsAdapter;
      default:
        throw new Error(`Unsupported airticket issuer: ${issuer}`);
    }
  }
}
