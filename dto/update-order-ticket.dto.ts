import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderTicketDto } from '@modules/order-flight/dto/create-order-ticket.dto';

export class UpdateOrderTicketDto  extends PartialType(CreateOrderTicketDto)  {

}
