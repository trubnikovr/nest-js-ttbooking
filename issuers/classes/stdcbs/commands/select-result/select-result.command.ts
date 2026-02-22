import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { SelectResultQueryDto } from './select-result.query.dto';
import { SelectResultResponseDto } from './select-result.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('SELECTRESULT')
@Endpoint('select-result')
@Query(SelectResultQueryDto)
@Response(SelectResultResponseDto)
export class SelectResultCommand extends BaseCommand<SelectResultQueryDto, SelectResultResponseDto> {}