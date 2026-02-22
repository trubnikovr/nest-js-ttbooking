import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { SelectFlightQueryDto } from './select-flight.query.dto';
import { SelectFlightResponseDto } from './select-flight.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('SELECTFLIGHT')
@Endpoint('select-flight')
@Query(SelectFlightQueryDto)
@Response(SelectFlightResponseDto)
export class SelectFlightCommand extends BaseCommand<SelectFlightQueryDto, SelectFlightResponseDto> {}