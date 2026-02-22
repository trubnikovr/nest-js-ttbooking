import { Injectable } from '@nestjs/common';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { SearchFlightsQueryDto } from './search-flights.query.dto';
import { SearchFlightsResponseDto } from './search-flights.response.dto';
import { Command } from '../../decorators/command.decorator';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('SEARCHFLIGHTS')
@Endpoint('search-flights')
@Query(SearchFlightsQueryDto)
@Response(SearchFlightsResponseDto)
export class SearchFlightsCommand extends BaseCommand<
  SearchFlightsQueryDto,
  SearchFlightsResponseDto
> {}