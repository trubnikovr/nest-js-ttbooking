import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { DisplayTicketsQueryDto } from './display-tickets.query.dto';
import { DisplayTicketsResponseDto } from './display-tickets.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('DISPLAYTICKETS')
@Endpoint('display-tickets')
@Query(DisplayTicketsQueryDto)
@Response(DisplayTicketsResponseDto)
export class DisplayTicketsCommand extends BaseCommand<DisplayTicketsQueryDto, DisplayTicketsResponseDto> {}