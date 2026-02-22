import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { SearchFRQueryDto } from './search-fr.query.dto';
import { SearchFRResponseDto } from './search-fr.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('SEARCHFR')
@Endpoint('search-fr')
@Query(SearchFRQueryDto)
@Response(SearchFRResponseDto)
export class SearchFRCommand extends BaseCommand<SearchFRQueryDto, SearchFRResponseDto> {}