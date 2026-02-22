import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { SelectFopQueryDto } from './select-fop.query.dto';
import { SelectFopResponseDto } from './select-fop.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('SELECTFOP')
@Endpoint('select-fop')
@Query(SelectFopQueryDto)
@Response(SelectFopResponseDto)
export class SelectFopCommand extends BaseCommand<SelectFopQueryDto, SelectFopResponseDto> {}