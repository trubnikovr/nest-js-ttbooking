import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { CancelBookingQueryDto } from './cancel-booking.query.dto';
import { CancelBookingResponseDto } from './cancel-booking.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('CANCELBOOKING')
@Endpoint('cancel-booking')
@Query(CancelBookingQueryDto)
@Response(CancelBookingResponseDto)
export class CancelBookingCommand extends BaseCommand<CancelBookingQueryDto, CancelBookingResponseDto> {}