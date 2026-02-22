import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
 import { TicketIssuerFactory } from '@modules/order-flight/issuers/ticket-issuer.factory';
import { StdcbsAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs.adapter';
import { StdcbsBookingAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs-booking.adapter';
import { StdcbsFlightsAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs-flights.adapter';
import { StdcbsPaymentAdapter } from '@modules/order-flight/issuers/adapters/stdcbs/stdcbs-payment.adapter';
import { BookingService } from '@modules/booking/booking.service';
import {
  CreateBookingCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/create-booking/create-booking.command';
import {
  CreateResultCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/create-result/create-result.command';
import { CreateBRCommand } from '@modules/order-flight/issuers/classes/stdcbs/commands/create-br/create-br.command';
import {
  DisplayOrderCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/display-order/display-order.command';
import {
  DisplayCreateCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/display-create/display-create.command';
import {
  DisplayStatusCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/display-status/display-status.command';
import {
  DisplayTicketsCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/display-tickets/display-tickets.command';
import { LoadBookingCommand } from '@modules/order-flight/issuers/classes/stdcbs/commands/load-booking/load-booking.command';
import {
  CancelBookingCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/cancel-booking/cancel-booking.command';
import { ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { StdcbsBookingService } from '@modules/order-flight/issuers/classes/stdcbs/stdcbs.booking.service';
import { StdcbsFlightsService } from '@modules/order-flight/issuers/classes/stdcbs/stdcbs.flights.service';
import {
  SearchFlightsCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/search-flights/search-flights.command';
import {
  SearchResultCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/search-result/search-result.command';
import { SearchFRCommand } from '@modules/order-flight/issuers/classes/stdcbs/commands/search-fr/search-fr.command';
import {
  SelectFlightCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/select-flight/select-flight.command';
import {
  SelectResultCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/select-result/select-result.command';
import { SelectFRCommand } from '@modules/order-flight/issuers/classes/stdcbs/commands/select-fr/select-fr.command';
import { StdcbsPaymentService } from '@modules/order-flight/issuers/classes/stdcbs/stdcbs.payment.service';
import { SelectFopCommand } from '@modules/order-flight/issuers/classes/stdcbs/commands/select-fop/select-fop.command';
import {
  IssueTicketsCommand
} from '@modules/order-flight/issuers/classes/stdcbs/commands/issue-tickets/issue-tickets.command';
import { PayDepositCommand } from '@modules/order-flight/issuers/classes/stdcbs/commands/pay-deposit/pay-deposit.command';
import { SearchResultTicketEntity } from '@modules/order-flight/entities/search-result-ticket.entity';
import { SearchResultService } from '@modules/order-flight/search-result.service';
import { OrderFlightEntity } from '@modules/order-flight/entities/order-flight.entity';
import { OrderFlightService } from '@modules/order-flight/order-flight.service';
import { OrderTicketControllerApi } from '@modules/order-flight/controllers/order-ticket-api.controller';
import { OrderTicketControllerHtml } from '@modules/order-flight/controllers/order-ticket-html.controller';
import { UserModule } from '@modules/user/user.module';
import { OrderFlightTicketEntity } from '@modules/order-flight/entities/order-flight-ticket.entity';
import { Issuer } from '../../shared/types/FlightType';
import { OrderProcessingService } from '@modules/order-flight/services/OrderProcessingService';
import { OrganizationModule } from '@modules/organization/organization.module';

@Module({
  imports: [
    HttpModule,
    TypeOrmModule.forFeature([OrderFlightEntity, OrderFlightTicketEntity, SearchResultTicketEntity],),
    UserModule,
    OrganizationModule
  ],
  controllers: [ OrderTicketControllerApi, OrderTicketControllerHtml],
  providers: [
    {
      provide: 'TICKET_ISSUER', // Токен для интерфейса
      inject: [TicketIssuerFactory],
      useFactory: (ticketIssuerFactory: TicketIssuerFactory)=> {
        return ticketIssuerFactory.createClient(Issuer.TTBOOKING)
      },
    },
    ConfigService,
    OrderFlightService,
    OrderProcessingService,
    TicketIssuerFactory,
    StdcbsAdapter,
    CreateBookingCommand,
    CreateResultCommand,
    StdcbsBookingService,
    StdcbsFlightsAdapter,
    StdcbsPaymentAdapter,
    StdcbsPaymentService,
    SelectFopCommand,
    IssueTicketsCommand,
    PayDepositCommand,
    SelectFRCommand,
    SelectResultCommand,
    SelectFlightCommand,
    SearchFRCommand,
    SearchResultCommand,
    SearchFlightsCommand,
    StdcbsFlightsService,
    CreateBRCommand,
    DisplayOrderCommand,
    DisplayCreateCommand,
    DisplayStatusCommand,
    DisplayTicketsCommand,
    LoadBookingCommand,
    CancelBookingCommand,
    {
      provide: BookingService,
      useClass: StdcbsBookingAdapter
    },
    StdcbsBookingAdapter,
    StdcbsFlightsAdapter,
    StdcbsPaymentAdapter,
    SearchFlightsCommand,
    SearchResultCommand,
    SearchFRCommand,
    SelectFlightCommand,
    SearchResultService,
    SelectResultCommand,
    SelectFRCommand,
    SelectFopCommand,
    IssueTicketsCommand,
    PayDepositCommand,
  ],
  exports: [OrderFlightService, OrderProcessingService, TicketIssuerFactory, StdcbsAdapter, SearchResultService],
})
export class OrderFlightModule {}
