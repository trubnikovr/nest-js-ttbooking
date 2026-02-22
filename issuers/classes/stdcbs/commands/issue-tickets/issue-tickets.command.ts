import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { IssueTicketsQueryDto } from './issue-tickets.query.dto';
import { IssueTicketsResponseDto } from './issue-tickets.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('ISSUETICKETS')
@Endpoint('issue-tickets')
@Query(IssueTicketsQueryDto)
@Response(IssueTicketsResponseDto)
export class IssueTicketsCommand extends BaseCommand<IssueTicketsQueryDto, IssueTicketsResponseDto> {}