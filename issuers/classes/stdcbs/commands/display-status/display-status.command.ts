import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { DisplayStatusQueryDto } from './display-status.query.dto';
import { DisplayStatusResponseDto } from './display-status.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('DISPLAYSTATUS')
@Endpoint('display-status')
@Query(DisplayStatusQueryDto)
@Response(DisplayStatusResponseDto)
export class DisplayStatusCommand extends BaseCommand<DisplayStatusQueryDto, DisplayStatusResponseDto> {}