import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { DisplayOrderQueryDto } from './display-order.query.dto';
import { DisplayOrderResponseDto } from './display-order.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('DISPLAYORDER')
@Endpoint('display-order')
@Query(DisplayOrderQueryDto)
@Response(DisplayOrderResponseDto)
export class DisplayOrderCommand extends BaseCommand<DisplayOrderQueryDto, DisplayOrderResponseDto> {}