import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { CreateBookingQueryDto } from './create-booking.query.dto';
import { CreateBookingResponseDto } from './create-booking.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('CREATEBOOKING')
@Endpoint('create-booking')
@Query(CreateBookingQueryDto)
@Response(CreateBookingResponseDto)
export class CreateBookingCommand extends BaseCommand<CreateBookingQueryDto, CreateBookingResponseDto> {}