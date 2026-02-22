import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { Reflector } from '@nestjs/core';
import { Injectable, Logger, Query } from '@nestjs/common';
import { ENDPOINT_KEY } from '../decorators/endpoint.decorator';
import { StdcbsCommandInterface } from './stdcbs-command.interface';
import { COMMAND_KEY } from '../decorators/command.decorator';
import * as crypto from 'crypto';
import { plainToInstance } from 'class-transformer';
import { validateOrReject, ValidationError } from 'class-validator';
import { ICommandQuery } from './command-query.interface';
import { QUERY_KEY } from '../decorators/query.decorator';
import { format, formatISO } from 'date-fns';
import { BaseError } from '@core/exceptions/BaseError';
import { OrganizationService } from '@modules/organization/organization.service';
import * as _ from 'lodash';
import axios from 'axios';
import { formatInTimeZone } from 'date-fns-tz';


@Injectable()
export class BaseCommand<Q, R> implements StdcbsCommandInterface<Q, R>{

  private readonly logger = new Logger(this.constructor.name);
  private  baseUrl: string;
  private  userId: number;
  private  agencyId: number;
  private readonly endpoint: string;
  private  password: string;
  private readonly command: string;
  private readonly queryDto: ICommandQuery;

  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
    private readonly organizationService: OrganizationService,
    private readonly reflector: Reflector
  ) {


    // this.baseUrl = 'https://dev.ttbooking.ru/api/scbs/json';
    // this.userId = 10671;
    // this.agencyId = 7636;
    // this.password = '$2y$10$07EFGxh6j5cz/X/JN.ZO3OyoMMyfg5XROaO/vkGNde71F81xc6pvS';

    this.endpoint = this.reflector.get(ENDPOINT_KEY, this.constructor);
    this.command = this.reflector.get(COMMAND_KEY, this.constructor);
    this.queryDto = this.reflector.get(QUERY_KEY, this.constructor);
  }

  async execute(query: Q & {organizationId: string}): Promise<R> {

    const queryDto: any = plainToInstance(this.queryDto as new () => Q, query);
    try {
      await validateOrReject(queryDto);
    } catch (errors) {
      if (errors instanceof Array && errors[0] instanceof ValidationError) {
        this.logger.error('Query validation failed:', errors);
        throw new Error('Invalid query parameters.');
      } else {
        this.logger.error('An unexpected error occurred during validation:', errors);
        throw errors;
      }
    }

    if (!query.organizationId) {
      this.logger.error('OrganizationId is empty ccheck request commend = ',  this.command );
      throw new Error('Invalid query parameters.');
    }

    const organization = await this.organizationService.findOne(query.organizationId)
    if (!organization) {
      this.logger.error(`OrganizationId ${query.organizationId} not found`,  this.command );
      throw new Error('Invalid query parameters.');
    }
    const settings = organization.ttbooking;
    if (_.isEmpty(settings)) {
      this.logger.error(`OrganizationId ${query.organizationId} ttboking settings is empty`,  this.command );
      throw new Error('Invalid query parameters.');
    }

    if (_.some(settings, value => _.isNil(value) || value === '')) {
      throw new Error('Настройки заполнены не полностью');
    }

    this.baseUrl = settings.baseUrl;
    this.userId = settings.userId;
    this.agencyId = settings.agencyId;
    this.password = settings.password;
    console.log(JSON.stringify(queryDto, null, 2));

    try {
      // TODO: Move to axios interceptors

      const date = new Date();
      const zonedDate = formatInTimeZone(date, 'Europe/Berlin', "yyyy-MM-dd'T'HH:mm:ssXXX");
      const time = zonedDate;

      const hash = this.generateHash(time);

      // this.userId = 10671;
      // this.baseUrl = 10671;
      // this.agencyId = 7636;
      // this.password = '$2y$10$07EFGxh6j5cz/X/JN.ZO3OyoMMyfg5XROaO/vkGNde71F81xc6pvS';
      const { data } = await this.httpService.axiosRef.request<any, { data: { respond: R } }>({
        url: `${this.baseUrl}`,
        method: 'POST',
        data: {
          context: {
            agency: this.agencyId,
            user: this.userId,
            time,
            hash,
            locale: 'ru',
            command: this.command
          },
          parameters: query
        },
      });

      return data?.respond;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const responseData = error.response?.data;

        this.logger.error(`HTTP error during request to ${this.baseUrl}`, {
          status,
          data: responseData,
          command: this.command,
        });

        if (status === 422) {
          throw new Error('Неверные данные при запросе к внешнему ресурсу (422)');
        }

        throw new Error(`Внешний API вернул ошибку: ${status}`);
      }

      this.logger.error('Unexpected error during HTTP request:', error);
      throw error;
    }
  }

  private generateHash(time: string): string {
    const params = {
      agency: this.agencyId,
      password: this.password,
      time,
      user: this.userId,
    };

    const paramString = Object.entries(params)
      .map(([key, value]) => `${key}=${value}`)
      .join('&');

    return crypto.createHash('md5').update(paramString).digest('hex');
  }
}
