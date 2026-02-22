import { Injectable } from '@nestjs/common';
import { SearchFlightsCommand } from './commands/search-flights/search-flights.command';
import { SearchResultCommand } from './commands/search-result/search-result.command';
import { SearchFRCommand } from './commands/search-fr/search-fr.command';
import { SelectFlightCommand } from './commands/select-flight/select-flight.command';
import { SelectResultCommand } from './commands/select-result/select-result.command';
import { SelectFRCommand } from './commands/select-fr/select-fr.command';
import { SearchFlightsQueryDto } from './commands/search-flights/search-flights.query.dto';
import { SearchResultQueryDto } from './commands/search-result/search-result.query.dto';
import { SearchFRQueryDto } from './commands/search-fr/search-fr.query.dto';
import { SelectFlightQueryDto } from './commands/select-flight/select-flight.query.dto';
import { SelectResultQueryDto } from './commands/select-result/select-result.query.dto';
import { SelectFRQueryDto } from './commands/select-fr/select-fr.query.dto';
import { SearchFRResponseDto } from '@modules/order-flight/issuers/classes/stdcbs/commands/search-fr/search-fr.response.dto';

import {
  SearchFlightsResponseDto
} from '@modules/order-flight/issuers/classes/stdcbs/commands/search-flights/search-flights.response.dto';

@Injectable()
export class StdcbsFlightsService {
  constructor(
    private readonly searchFlightsCommand: SearchFlightsCommand,
    private readonly searchResultCommand: SearchResultCommand,
    private readonly searchFRCommand: SearchFRCommand,
    private readonly selectFlightCommand: SelectFlightCommand,
    private readonly selectResultCommand: SelectResultCommand,
    private readonly selectFRCommand: SelectFRCommand,
  ) {}

  /**
   * Поиск вариантов перелёта
   *
   * @param query
   */
  async searchFlights(query: SearchFlightsQueryDto): Promise<SearchFlightsResponseDto> {

    const respond = await this.searchFlightsCommand.execute(query)

    return respond;
  }

  /**
   * Получить результаты поиска
   *
   * @param query
   */
  async searchResult(query: SearchResultQueryDto) {
    return await this.searchResultCommand.execute(query);
  }

  /**
   * Релиз поиска вариантов перелёта
   *
   * @param query
   */
  async searchFR(query: SearchFRQueryDto): Promise<SearchFRResponseDto> {
    return await this.searchFRCommand.execute(query);
  }

  /**
   * Выбор варианта перелёта
   *
   * @param query
   */
  async selectFlight(query: SelectFlightQueryDto) {
    return await this.selectFlightCommand.execute(query);
  }

  /**
   * Получить результаты выбора варианта перелёта
   *
   * @param query
   */
  async selectResult(query: SelectResultQueryDto) {
    return await this.selectResultCommand.execute(query);
  }

  /**
   * Релиз выбора варианта перелёта
   *
   * @param query
   */
  async selectFR(query: SelectFRQueryDto) {
    return await this.selectFRCommand.execute(query);
  }
}
