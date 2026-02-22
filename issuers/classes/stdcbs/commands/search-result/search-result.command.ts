import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { SearchResultQueryDto } from './search-result.query.dto';
import { SearchResultResponseDto } from './search-result.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('SEARCHRESULT')
@Endpoint('search-result')
@Query(SearchResultQueryDto)
@Response(SearchResultResponseDto)
export class SearchResultCommand extends BaseCommand<SearchResultQueryDto, SearchResultResponseDto> {}