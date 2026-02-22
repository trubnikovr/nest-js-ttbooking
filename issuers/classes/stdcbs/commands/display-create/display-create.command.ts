import { Injectable } from '@nestjs/common';
import { Command } from '../../decorators/command.decorator';
import { Endpoint } from '../../decorators/endpoint.decorator';
import { DisplayCreateQueryDto } from './display-create.query.dto';
import { DisplayCreateResponseDto } from './display-create.response.dto';
import { BaseCommand } from '../base.command';
import { Query } from '../../decorators/query.decorator';
import { Response } from '../../decorators/response.decorator';

@Injectable()
@Command('DISPLAYCREATE')
@Endpoint('display-create')
@Query(DisplayCreateQueryDto)
@Response(DisplayCreateResponseDto)
export class DisplayCreateCommand extends BaseCommand<DisplayCreateQueryDto, DisplayCreateResponseDto> {}