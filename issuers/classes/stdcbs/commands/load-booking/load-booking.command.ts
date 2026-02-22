import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { LoadBookingQueryDto } from './load-booking.query.dto';
import { LoadBookingResponseDto } from './load-booking.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('LOADBOOKING')
@Endpoint('load-booking')
@Query(LoadBookingQueryDto)
@Response(LoadBookingResponseDto)
export class LoadBookingCommand extends BaseCommand<LoadBookingQueryDto, LoadBookingResponseDto> {}