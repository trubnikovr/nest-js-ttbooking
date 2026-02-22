import { SetMetadata } from '@nestjs/common';
import { ICommandResponse } from '../commands/command-response.interface';

export const RESPONSE_KEY = 'stdcbs_command_response';

export const Response = (response: ICommandResponse) =>
  SetMetadata(RESPONSE_KEY, response);