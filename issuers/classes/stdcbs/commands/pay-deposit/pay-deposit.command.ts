import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { PayDepositQueryDto } from './pay-deposit.query.dto';
import { PayDepositResponseDto } from './pay-deposit.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('PAYDEPOSIT')
@Endpoint('pay-deposit')
@Query(PayDepositQueryDto)
@Response(PayDepositResponseDto)
export class PayDepositCommand extends BaseCommand<PayDepositQueryDto, PayDepositResponseDto> {}