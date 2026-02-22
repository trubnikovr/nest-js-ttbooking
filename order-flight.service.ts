import { DeepPartial, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { OrderFlightEntity } from './entities/order-flight.entity';
import { CreateOrderTicketDto } from './dto/create-order-ticket.dto';
import { UpdateOrderTicketDto } from './dto/update-order-ticket.dto';
import { IPaginationMeta } from '../../shared/types/Responses';
import { FindAllOrderTicketDto } from '@modules/order-flight/dto/find-all-order-ticket.dto';
import { SanitizerService } from '@modules/core/services/sanitizer.service';
import getCurrentLang from '@core/utils/getCurentLang';
import { LanguageCodeEnum } from '@enums/language-code.enum';
import { generateOrderFlightNumber } from '@core/utils/generateOrderNumber';
import { FindOrderFlightsDto } from '../../mobile-api/dtos/find-all-order-flights.dto';
import { FindOptionsWhere } from 'typeorm/find-options/FindOptionsWhere';

@Injectable()
export class OrderFlightService {
  constructor(
    @InjectRepository(OrderFlightEntity)
    private orderFlightEntityRepository: Repository<OrderFlightEntity>,
    private sanitizerService: SanitizerService,
  ) {}

  async create(createOrderTicketDto: CreateOrderTicketDto): Promise<OrderFlightEntity> {
    const orderTicketEntity = await this.orderFlightEntityRepository.save(
      this.orderFlightEntityRepository.create({
        ...createOrderTicketDto,
        number: generateOrderFlightNumber()
      }),
    );
    return orderTicketEntity;
  }

  async findAll(where = {}): Promise<OrderFlightEntity[]> {
    return await this.orderFlightEntityRepository.find({ where, relations: ['user', 'tickets'] });
  }

  async findAllPaginate(query: FindAllOrderTicketDto): Promise<{ data: OrderFlightEntity[], meta: IPaginationMeta }> {
    const [entities, count] = await this.orderFlightEntityRepository.findAndCount({ where: query.where,
      order: query.order,
      skip: query.skip,
      take: query.limit, relations:  ['user', 'tickets'] });

    return {
      data: this.sanitizerService.orderFlights(entities, query.lang),
      meta: this.sanitizerService.meta(count, query.page, query.limit),
    };
  }

  async findAllPaginateByUser(userId: string, query: FindOrderFlightsDto) {
    const [entities, count] = await this.orderFlightEntityRepository.findAndCount({
      where: {
        ...query.where,
        userId: userId
      },
      order: query.order,
      skip: query.skip,
      take: query.limit, relations:  ['user', 'tickets'] });

    return {
      data: this.sanitizerService.orderFlights(entities, query.lang),
      meta: this.sanitizerService.meta(count, query.page, query.limit),
    };
  }

  async findById(id: string): Promise<OrderFlightEntity> {
    return await this.orderFlightEntityRepository.findOne({ where: { id }, relations: ['user', 'tickets', 'organization'] });
  }

  async getSanitizedById(id: string): Promise<OrderFlightEntity> {
    const orderFlightEntity = await this.orderFlightEntityRepository.findOne({ where: { id }, relations: ['user', 'tickets'] })

    if (!orderFlightEntity) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return this.sanitizerService.orderFlights([orderFlightEntity], getCurrentLang())[0];
  }

  async update(id: string, updateOrderTicketDto: UpdateOrderTicketDto): Promise<OrderFlightEntity> {
    const orderTicket = await this.findById(id);
    if (!orderTicket) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    // Обновляем остальные поля
    Object.assign(orderTicket, updateOrderTicketDto);

    return await this.orderFlightEntityRepository.save(orderTicket);
  }

  async remove(id: string): Promise<void> {
    await this.orderFlightEntityRepository.delete(id);
  }

  async statuses(currentLang: LanguageCodeEnum) {
    return this.sanitizerService.orderFlightsStatuses(currentLang)
  }

  async findOne(where: FindOptionsWhere<OrderFlightEntity>): Promise<OrderFlightEntity> {
    return await this.orderFlightEntityRepository.findOne({ where, relations: ['user', 'tickets', 'organization'] });
  }

  async getSanitizedOne(where: FindOptionsWhere<OrderFlightEntity>): Promise<OrderFlightEntity> {
    const orderFlightEntity = await this.orderFlightEntityRepository.findOne({ where, relations: ['user', 'tickets', 'organization'] })
    if (!orderFlightEntity) {
      throw new NotFoundException('Order not found');
    }

    return  this.sanitizerService.orderFlights([orderFlightEntity], getCurrentLang())[0];
  }
}
