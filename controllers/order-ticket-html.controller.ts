import { Request, Response } from 'express';
import { Get, NotFoundException, Param, Render, Req, Res } from '@nestjs/common';

import { ControllerDashboard } from '@core/decorators/ControllerDashboard';
import { OrderFlightEntity } from '@modules/order-flight/entities/order-flight.entity';
import { OrderFlightService } from '@modules/order-flight/order-flight.service';
import { UserService } from '@modules/user/user.service';
import { FindAllUsersDto } from '@modules/user/dto/find-all-users.dto';
import getCurrentLang from '@core/utils/getCurentLang'; // Предполагаем наличие декоратора

@ControllerDashboard('order-flights') // Используем декоратор для указания пути
export class OrderTicketControllerHtml {
  constructor(
    private readonly orderTicketService: OrderFlightService,
    private readonly userService: UserService,

  ) { }

  @Get()
  @Render('pages/order-flights/index') // Путь к шаблону index.twig
  async index(@Req() req: Request): Promise<{ orders: OrderFlightEntity[], content: string }> {
    const orders = await this.orderTicketService.findAll(); // Получаем все заказы
    return { orders, content: 'Order Ticket List' };
  }

  @Get('/create')
  @Render('pages/order-flights/create') // Путь к шаблону create.twig
  async create(@Req() req: Request): Promise<any> {
    const clients = await this.userService.findAllClientsPaginate(new FindAllUsersDto())
    const statuses = await this.orderTicketService.statuses(getCurrentLang())

    return { clients, statuses };
  }

  @Get('/edit/:id')
  @Render('pages/order-flights/edit') // Путь к шаблону edit.twig
  async edit(@Param('id') id: string,
             @Res() res: Response): Promise<any> {
    const order = await this.orderTicketService.findById(id); // Получаем заказ по ID
    if (!order) {
      throw new NotFoundException();
    }
    const statuses = await this.orderTicketService.statuses(getCurrentLang())

    return { order, statuses }; // Передаем заказ в шаблон
  }
}
