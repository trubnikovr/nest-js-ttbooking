import { Injectable } from '@nestjs/common';
import { CreateBookingCommand } from './commands/create-booking/create-booking.command';
import { CreateResultCommand } from './commands/create-result/create-result.command';
import { CreateBRCommand } from './commands/create-br/create-br.command';
import { DisplayOrderCommand } from './commands/display-order/display-order.command';
import { DisplayCreateCommand } from './commands/display-create/display-create.command';
import { DisplayStatusCommand } from './commands/display-status/display-status.command';
import { DisplayTicketsCommand } from './commands/display-tickets/display-tickets.command';
import { LoadBookingCommand } from './commands/load-booking/load-booking.command';
import { CancelBookingCommand } from './commands/cancel-booking/cancel-booking.command';
import { LoadBookingQueryDto } from './commands/load-booking/load-booking.query.dto';
import { DisplayTicketsQueryDto } from './commands/display-tickets/display-tickets.query.dto';
import { CancelBookingQueryDto } from './commands/cancel-booking/cancel-booking.query.dto';
import { DisplayStatusQueryDto } from './commands/display-status/display-status.query.dto';
import { DisplayCreateQueryDto } from './commands/display-create/display-create.query.dto';
import { DisplayOrderQueryDto } from './commands/display-order/display-order.query.dto';
import { CreateBRQueryDto } from './commands/create-br/create-br.query.dto';
import { CreateResultQueryDto } from './commands/create-result/create-result.query.dto';
import { CreateBookingQueryDto } from './commands/create-booking/create-booking.query.dto';

@Injectable()
export class StdcbsBookingService {
  constructor(
    private readonly createBookingCommand: CreateBookingCommand,
    private readonly createResultCommand: CreateResultCommand,
    private readonly createBRCommand: CreateBRCommand,
    private readonly displayOrderCommand: DisplayOrderCommand,
    private readonly displayCreateCommand: DisplayCreateCommand,
    private readonly displayStatusCommand: DisplayStatusCommand,
    private readonly displayTicketsCommand: DisplayTicketsCommand,
    private readonly loadBookingCommand: LoadBookingCommand,
    private readonly cancelBookingCommand: CancelBookingCommand,
  ) {}

  /**
   * Cоздать бронирование
   *
   * @param query
   */
  async createBooking(query: CreateBookingQueryDto) {
    return await this.createBookingCommand.execute(query);
  }

  /**
   * Результат бронирования
   *
   * @param query
   */
  async createResult(query: CreateResultQueryDto) {
    return await this.createResultCommand.execute(query);
  }

  /**
   * Релиз бронирования
   *
   * @param query
   */
  async createBR(query: CreateBRQueryDto) {
    return await this.createBRCommand.execute(query);
  }

  /**
   * Показать данные по заказу
   *
   * Запрос на сервер с целью получить текущее состояние брони. В
   * случае, если по брони были выписаны билеты, то возвращаемые
   * данные являются информацией по билетам (структура та же
   * (B)). Запрос не приводит к запросу в систему бронирования и
   * обновлению информации на удалённом сервере.
   *
   * @param query
   */
  async displayOrder(query: DisplayOrderQueryDto) {
    return await this.displayOrderCommand.execute(query);
  }

  /**
   * Получить данные бронирования
   *
   * Аналогичен DISPLAYORDER, возвращает всегда результат
   * создания брони. То есть то, что вернулось при запросе
   * CREATERESULT.
   *
   * @param query
   */
  async displayCreate(query: DisplayCreateQueryDto) {
    return await this.displayCreateCommand.execute(query);
  }


  /**
   * Получить текущее состояние заказа
   *
   * Аналогичен DISPLAYORDER, возвращает всегда состояние
   * брони. Даже если выписаны билеты.
   *
   * @param query
   */
  async displayStatus(query: DisplayStatusQueryDto) {
    return await this.displayStatusCommand.execute(query);
  }


  /**
   * Получить билеты
   *
   * Аналогичен DISPLAYORDER, возвращает всегда список
   * билетов. В случае отсутствия выписанных билетов, список
   * продуктов будет пуст.
   *
   * @param query
   */
  async displayTickets(query: DisplayTicketsQueryDto) {
    return await this.displayTicketsCommand.execute(query);
  }


  /**
   * Обновление статуса брони
   *
   * Аналогичен DISPLAYORDER, но в отличие от него приводит к
   * запросе в систему бронирования и обновлению информации на
   * удалённом сервере.
   *
   * @param query
   */
  async loadBooking(query: LoadBookingQueryDto) {
    return await this.loadBookingCommand.execute(query);
  }


  /**
   * Отмена бронирования
   *
   * Запрос аннулирует невыписанную бронь и войдирует
   * выписанные билеты, если то позволяет система бронирования.
   *
   * @param query
   */
  async cancelBooking(query: CancelBookingQueryDto) {
    return await this.cancelBookingCommand.execute(query);
  }
}
