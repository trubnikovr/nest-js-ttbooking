import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { CreateBRQueryDto } from './create-br.query.dto';
import { CreateBRResponseDto } from './create-br.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('CREATEBR')
@Endpoint('create-br')
@Query(CreateBRQueryDto)
@Response(CreateBRResponseDto)
export class CreateBRCommand extends BaseCommand<CreateBRQueryDto, CreateBRResponseDto> {}