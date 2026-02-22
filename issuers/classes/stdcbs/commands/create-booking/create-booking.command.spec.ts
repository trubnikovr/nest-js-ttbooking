import { Test, TestingModule } from '@nestjs/testing';
import { CreateBookingCommand } from './create-booking.command';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule, HttpService } from '@nestjs/axios';
import { AxiosResponse } from 'axios';
import { CreateBookingResponseDto } from './create-booking.response.dto';

describe('CreateBookingCommand', () => {
  let command: CreateBookingCommand;
  let httpService: HttpService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot(), HttpModule],
      providers: [CreateBookingCommand],
    }).compile();

    command = module.get<CreateBookingCommand>(CreateBookingCommand);
    httpService = module.get<HttpService>(HttpService);
  });

  it('should be defined', () => {
    expect(command).toBeDefined();
  });

  it('should execute create booking command', async () => {

    //const query: CreateBookingQueryDto = {
    const query = {
      token: 'test_token',
      flightsGroup: { flightGroup: [] },
      customer: { name: '1231', email: 'test@test.com', countryCode: 'test', areaCode: 'test', phone: 'test'},
      passengers: [],
    };

    const response: CreateBookingResponseDto = {
      token: 'response_token',
      messages: {},
    };

    const mockResponse: AxiosResponse<CreateBookingResponseDto> = {
      data: response,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {
        headers: undefined,
      },
    };

    jest.spyOn(httpService.axiosRef, 'request')
      .mockImplementationOnce(() => Promise.resolve(mockResponse));


    expect(await command.execute(query as any)).toEqual(response);
  });
});