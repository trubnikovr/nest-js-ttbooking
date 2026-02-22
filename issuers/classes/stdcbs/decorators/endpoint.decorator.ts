import { SetMetadata } from '@nestjs/common';

export const ENDPOINT_KEY = 'stdcbs_endpoint';

export const Endpoint = (endpoint?: string) =>
  SetMetadata(ENDPOINT_KEY, endpoint);