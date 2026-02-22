import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { FindAllOrderTicketDto } from '@modules/order-flight/dto/find-all-order-ticket.dto';
import { IPaginationMeta } from '../../shared/types/Responses';
import { SanitizerService } from '@modules/core/services/sanitizer.service';
import { SearchResultTicketEntity } from '@modules/order-flight/entities/search-result-ticket.entity';
import { DeepPartial } from 'typeorm/common/DeepPartial';

@Injectable()
export class SearchResultService {
  constructor(
    @InjectRepository(SearchResultTicketEntity)
    private searchResultTicketEntityRepository: Repository<SearchResultTicketEntity>,
    private sanitizerService: SanitizerService,
  ) {
  }

  async create(token: DeepPartial<SearchResultTicketEntity>): Promise<SearchResultTicketEntity> {
    const ticket: SearchResultTicketEntity = this.searchResultTicketEntityRepository.create(token);
    return await this.searchResultTicketEntityRepository.save(ticket);
  }

  async findAllPaginate(query: FindAllOrderTicketDto): Promise<{ data: SearchResultTicketEntity[], meta: IPaginationMeta }> {
    const [roles, count] = await this.searchResultTicketEntityRepository.findAndCount({where: query.where,
      order: query.order,
      skip: query.skip,
      take: query.limit, relations: ['organization'] });
    return {
      data: this.sanitizerService.companies(roles, query.lang),
      meta: this.sanitizerService.meta(count, query.page, query.limit),
    };

  }

  async findAll(where = {}) {
    return await this.searchResultTicketEntityRepository.findBy(where);
  }

  async findOne(id: string): Promise<SearchResultTicketEntity> {
    return await this.searchResultTicketEntityRepository.findOne({ where: { id }, relations: [] });
  }

  async findByToken(token: string): Promise<SearchResultTicketEntity> {
    return await this.searchResultTicketEntityRepository.findOne({ where: { token }, relations: [] });
  }

  async update(id: string, updateTicketDto: DeepPartial<SearchResultTicketEntity>): Promise<SearchResultTicketEntity> {
    await this.searchResultTicketEntityRepository.update(id, updateTicketDto);
    return await this.findOne(id);
  }
  async remove(id: string): Promise<void> {
    await this.searchResultTicketEntityRepository.softDelete(id); // Soft delete
  }

  async updateBookingResponseByToken(token: string, result: any) {
      return this.searchResultTicketEntityRepository.update({ token: token}, { bookingResponse: result })
  }

  async updateByToken(token: string, data: DeepPartial<SearchResultTicketEntity>) {
    return this.searchResultTicketEntityRepository.update({ token: token}, data)
  }
}
