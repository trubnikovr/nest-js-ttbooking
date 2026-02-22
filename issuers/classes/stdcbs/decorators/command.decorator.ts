import { SetMetadata } from '@nestjs/common';

export const COMMAND_KEY = 'stdcbs_command';

export const Command = (command?: string) =>
  SetMetadata(COMMAND_KEY, command);