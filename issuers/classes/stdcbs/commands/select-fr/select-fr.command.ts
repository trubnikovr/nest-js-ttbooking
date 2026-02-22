import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { SelectFRQueryDto } from './select-fr.query.dto';
import { SelectFRResponseDto } from './select-fr.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('SELECTFR')
@Endpoint('select-fr')
@Query(SelectFRQueryDto)
@Response(SelectFRResponseDto)
export class SelectFRCommand extends BaseCommand<SelectFRQueryDto, SelectFRResponseDto> {}