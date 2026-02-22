import { Inject, Injectable } from '@nestjs/common';
import { OrderFlightEntity } from '@modules/order-flight/entities/order-flight.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SanitizerService } from '@modules/core/services/sanitizer.service';
import { TicketIssuer } from '@modules/order-flight/issuers/ticket-issuer.abstract';
import * as _ from 'lodash';
import { BaseError } from '@core/exceptions/BaseError';
import { OrderTicketStatus } from '../../../shared/types/FlightType';

@Injectable()
export class OrderProcessingService {
  constructor(
    @Inject('TICKET_ISSUER')
    private readonly ticketIssuer: TicketIssuer,
    private sanitizerService: SanitizerService,
    @InjectRepository(OrderFlightEntity)
    private orderFlightEntityRepository: Repository<OrderFlightEntity>,
  ) {}

  async bookOrder(order: OrderFlightEntity)
  {
    try {

      const paymentService = this.ticketIssuer.paymentService()
      const bookingService = this.ticketIssuer.bookingService()
      const orderDetail = await bookingService.getDetails(order.bookingToken, order.organizationId);

      if (orderDetail.bookingFile.status !== 'NEW') {
          if (orderDetail.bookingFile.status === 'COMPLETE') {
            await this.addTicketsNumberToOrder(order, orderDetail)
            throw new BaseError("Order is complete");
          }
          throw new BaseError("Статус заказа не новый");
      }

      const result = await paymentService.payWithDeposit(order.bookingToken, order.organizationId)

      if (!_.isEmpty(result.messages?.message ?? null)) {
        console.error('OrderProcessingService2 bookOrder - 111 ')
        console.error(JSON.stringify(result, null, 4))
        console.error(result.messages)
        throw new BaseError(_.join(_.map(
          result.messages?.message, 'message'
        ), ', '));
      }

      await this.addTicketsNumberToOrder(order, result);
    } catch (e) {
      console.error(e);
      throw new BaseError('OrderProcessingService bookOrder - ' + e.toString());
    }

  }

  private async addTicketsNumberToOrder(order: OrderFlightEntity, result: any) {

    result.bookingFile.resume.products.forEach((product, index) => {
      order.tickets[index].ticketNumber = product.ticket;
    });

    order.status = OrderTicketStatus.PAID
    await this.orderFlightEntityRepository.save(order);
  }
}
