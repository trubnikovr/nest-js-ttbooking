import { SetMetadata } from '@nestjs/common';
import { ICommandQuery } from '../commands/command-query.interface';

export const QUERY_KEY = 'stdcbs_command_query';

export const Query = (query: ICommandQuery) =>
  SetMetadata(QUERY_KEY, query);