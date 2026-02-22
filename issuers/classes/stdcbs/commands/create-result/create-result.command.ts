import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { CreateResultQueryDto } from './create-result.query.dto';
import { CreateResultResponseDto } from './create-result.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';


@Injectable()
@Command('CREATERESULT')
@Endpoint('create-result')
@Query(CreateResultQueryDto)
@Response(CreateResultResponseDto)
export class CreateResultCommand extends BaseCommand<CreateResultQueryDto, CreateResultResponseDto> {}