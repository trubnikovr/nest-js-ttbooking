import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { OrderFlightService } from '../order-flight.service';
import { CreateOrderTicketDto } from '../dto/create-order-ticket.dto';
import { UpdateOrderTicketDto } from '../dto/update-order-ticket.dto';
import { ControllerApi } from '@core/decorators/ControllerApi';
import { FindAllOrderTicketDto } from '@modules/order-flight/dto/find-all-order-ticket.dto';

@ControllerApi('order-flights')
export class OrderTicketControllerApi {
  constructor(
    private readonly orderTicketService: OrderFlightService,
  ) {}

  @Post()
  async create(@Body() createOrderTicketDto: CreateOrderTicketDto) {
    return await this.orderTicketService.create(createOrderTicketDto);
  }

  @Get()
  async findAll(
    @Query() query: FindAllOrderTicketDto,
  ) {
    return await this.orderTicketService.findAllPaginate(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.orderTicketService.findById(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateOrderTicketDto: UpdateOrderTicketDto) {
    return await this.orderTicketService.update(id, updateOrderTicketDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.orderTicketService.remove(id);
  }
}
