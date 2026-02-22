import { Test, TestingModule } from '@nestjs/testing';
import { HttpModule } from '@nestjs/axios';
import { SearchFlightsCommand } from './commands/search-flights/search-flights.command';
import { AxiosResponse } from 'axios';
import { PassengerType } from './enum/passenger-type.enum';
import { ServiceClass } from './enum/service-class.enum';
import { ConfigModule } from '@nestjs/config';

describe('StdCbsApiService', () => {
  let service: SearchFlightsCommand;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot(), HttpModule],
      providers: [SearchFlightsCommand],
    }).compile();

    service = module.get<SearchFlightsCommand>(SearchFlightsCommand);

  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should execute search flights command', async () => {

    const response: AxiosResponse = {
      config: undefined, headers: undefined,
      data: {
        respond: {
          token: 'respond-0-token',
          messages: {
            message: [],
          },
          flightsGroup: {
            flightGroup: [
              {
                token: 'respond-0-flightGroup-0-token',
                carrier: {
                  code: 'SU',
                  name: 'Aeroflot',
                  account: '555',
                },
                eticket: true,
                latinRegistration: false,
                timeLimit: '2014-06-28T19:30:19+03:00',
                gds: 'GALILEO',
                itineraries: {
                  itinerary: [
                    {
                      token: 'respond-0-flightGroup-0-itinerary-0-token',
                      flights: {
                        flight: [
                          {
                            token: 'respond-0-flightGroup-0-itinerary-0-flight-0-token',
                            segments: {
                              segment: [
                                {
                                  token:
                                    'respond-0-flightGroup-0-itinerary-0-flight-0-segment-0-token',
                                  serviceClass: 'ECONOMY',
                                  bookingClass: 'V',
                                  fareBasis: 'VGRTU',
                                  carrier: {
                                    code: 'SU',
                                    name: 'Aeroflot',
                                  },
                                  equipment: {
                                    code: 'A380',
                                    name: 'Airbus A-380',
                                  },
                                  methLocomotion: 'AVIA',
                                  dateBegin: '2014-06-28T12:00:19',
                                  dateEnd: '2014-06-28T14:30:19',
                                  flightNumber: '123',
                                  locationBegin: {
                                    code: 'KGD',
                                    name: 'Kaliningrad',
                                  },
                                  cityBegin: {
                                    code: '',
                                    name: '',
                                  },
                                  countryBegin: {
                                    code: '',
                                    name: '',
                                  },
                                  locationEnd: {
                                    code: 'DME',
                                    name: 'Domodedovo',
                                  },
                                  cityEnd: {
                                    code: '',
                                    name: '',
                                  },
                                  countryEnd: {
                                    code: '',
                                    name: '',
                                  },
                                  terminalBegin: '',
                                  terminalEnd: 'D',
                                  starting: true,
                                  connected: false,
                                  travelDuration: 180,
                                  baggage: {
                                    type: '1PC',
                                    allow: 0,
                                    value: '',
                                  },
                                  regLocator: '',
                                },
                                {
                                  token:
                                    'respond-0-flightGroup-0-itinerary-0-flight-0-segment-1-token',
                                  serviceClass: 'ECONOMY',
                                  bookingClass: 'V',
                                  fareBasis: 'VGRTU',
                                  carrier: {
                                    code: 'SU',
                                    name: 'Aeroflot',
                                  },
                                  equipment: {
                                    code: 'A380',
                                    name: 'Airbus A-380',
                                  },
                                  methLocomotion: 'AVIA',
                                  dateBegin: '2014-06-28T16:30:19',
                                  dateEnd: '2014-06-28T17:50:19',
                                  flightNumber: '123',
                                  locationBegin: {
                                    code: 'DME',
                                    name: 'Domodedovo',
                                  },
                                  locationEnd: {
                                    code: 'ARH',
                                    name: 'Arkhangelsk',
                                  },
                                  terminalBegin: '',
                                  terminalEnd: 'D',
                                  starting: true,
                                  connected: false,
                                  travelDuration: 180,
                                  baggage: {
                                    type: '1PC',
                                    allow: 0,
                                    value: '',
                                  },
                                  regLocator: '',
                                },
                              ],
                            },
                          },
                          {
                            token: 'respond-0-flightGroup-0-itinerary-0-flight-1-token',
                            segments: {
                              segment: [
                                {
                                  token:
                                    'respond-0-flightGroup-0-itinerary-0-flight-1-segment-0-token',
                                  serviceClass: 'ECONOMY',
                                  bookingClass: 'V',
                                  fareBasis: 'VGRTU',
                                  carrier: {
                                    code: 'SU',
                                    name: 'Aeroflot',
                                  },
                                  equipment: {
                                    code: 'A380',
                                    name: 'Airbus A-380',
                                  },
                                  methLocomotion: 'AVIA',
                                  dateBegin: '2014-06-28T12:00:19',
                                  dateEnd: '2014-06-28T14:30:19',
                                  flightNumber: '123',
                                  locationBegin: {
                                    code: 'KGD',
                                    name: 'Kaliningrad',
                                  },
                                  locationEnd: {
                                    code: 'DME',
                                    name: 'Domodedovo',
                                  },
                                  terminalBegin: '',
                                  terminalEnd: 'D',
                                  starting: true,
                                  connected: false,
                                  travelDuration: 180,
                                  baggage: {
                                    type: '1PC',
                                    allow: 0,
                                    value: '',
                                  },
                                  regLocator: '',
                                },
                                {
                                  token:
                                    'respond-0-flightGroup-0-itinerary-0-flight-1-segment-1-token',
                                  serviceClass: 'ECONOMY',
                                  bookingClass: 'V',
                                  fareBasis: 'VGRTU',
                                  carrier: {
                                    code: 'SU',
                                    name: 'Aeroflot',
                                  },
                                  equipment: {
                                    code: 'A380',
                                    name: 'Airbus A-380',
                                  },
                                  methLocomotion: 'AVIA',
                                  dateBegin: '2014-06-28T21:30:19',
                                  dateEnd: '2014-06-28T22:50:19',
                                  flightNumber: '123',
                                  locationBegin: {
                                    code: 'DME',
                                    name: 'Domodedovo',
                                  },
                                  locationEnd: {
                                    code: 'ARH',
                                    name: 'Arkhangelsk',
                                  },
                                  terminalBegin: '',
                                  terminalEnd: 'D',
                                  starting: true,
                                  connected: false,
                                  travelDuration: 180,
                                  baggage: {
                                    type: '1PC',
                                    allow: 0,
                                    value: '',
                                  },
                                  regLocator: '',
                                },
                              ],
                            },
                          },
                        ],
                      },
                    },
                    {
                      token: 'respond-0-flightGroup-0-itinerary-1-token',
                      flights: {
                        flight: [
                          {
                            token: 'respond-0-flightGroup-0-itinerary-1-flight-0-token',
                            segments: {
                              segment: [
                                {
                                  token:
                                    'respond-0-flightGroup-0-itinerary-1-flight-0-segment-0-token',
                                  serviceClass: 'ECONOMY',
                                  bookingClass: 'V',
                                  fareBasis: 'VGRTU',
                                  carrier: {
                                    code: 'SU',
                                    name: 'Aeroflot',
                                  },
                                  equipment: {
                                    code: 'A380',
                                    name: 'Airbus A-380',
                                  },
                                  methLocomotion: 'AVIA',
                                  dateBegin: '2014-06-30T12:00:19',
                                  dateEnd: '2014-06-30T14:30:19',
                                  flightNumber: '123',
                                  locationBegin: {
                                    code: 'ARH',
                                    name: 'Arkhangelsk',
                                  },
                                  locationEnd: {
                                    code: 'DME',
                                    name: 'Domodedovo',
                                  },
                                  terminalBegin: '',
                                  terminalEnd: 'D',
                                  starting: true,
                                  connected: false,
                                  travelDuration: 180,
                                  baggage: {
                                    type: '1PC',
                                    allow: 0,
                                    value: '',
                                  },
                                  regLocator: '',
                                },
                                {
                                  token:
                                    'respond-0-flightGroup-0-itinerary-1-flight-0-segment-1-token',
                                  serviceClass: 'ECONOMY',
                                  bookingClass: 'V',
                                  fareBasis: 'VGRTU',
                                  carrier: {
                                    code: 'SU',
                                    name: 'Aeroflot',
                                  },
                                  equipment: {
                                    code: 'A380',
                                    name: 'Airbus A-380',
                                  },
                                  methLocomotion: 'AVIA',
                                  dateBegin: '2014-06-30T16:30:19',
                                  dateEnd: '2014-06-30T17:50:19',
                                  flightNumber: '123',
                                  locationBegin: {
                                    code: 'DME',
                                    name: 'Domodedovo',
                                  },
                                  locationEnd: {
                                    code: 'KGD',
                                    name: 'Kaliningrad',
                                  },
                                  terminalBegin: '',
                                  terminalEnd: 'D',
                                  starting: true,
                                  connected: false,
                                  travelDuration: 180,
                                  baggage: {
                                    type: '1PC',
                                    allow: 0,
                                    value: '',
                                  },
                                  regLocator: '',
                                },
                              ],
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
                fares: {
                  fareDesc: {},
                  fareSeats: {
                    fareSeat: [
                      {
                        passengerType: 'ADULT',
                        count: 2,
                        tarif: 4000,
                        taxes: 1000,
                        fee_sa: 425,
                        comis_sa: 113,
                        total: 5425,
                      },
                      {
                        passengerType: 'CHILD',
                        count: 1,
                        tarif: 2500,
                        taxes: 500,
                        fee_sa: 425,
                        comis_sa: 89,
                        total: 3425,
                      },
                    ],
                  },
                  fareTotal: {
                    tarif: 10500,
                    taxes: 2500,
                    fee_sa: 1275,
                    comis_sa: 315,
                    total: 14275,
                  },
                },
              },
            ],
          },
        },
      },
      status: 200,
      statusText: 'OK'
    };

    jest
      .spyOn(service['httpService'].axiosRef, 'request')
      .mockImplementationOnce(() => Promise.resolve(response));

    const commandResponse = await service.execute( {
      route: [
        {
          date: new Date(),
          locationBegin: {
            code: 'KGD',
            name: 'Kaliningrad',
          },
          locationEnd: {
            code: 'ARH',
            name: 'Arkhangelsk',
          },
        },
      ],
      seats: [
        {
          count: 2,
          passengerType: PassengerType.ADULT,
        },
      ],
      serviceClass: ServiceClass.ECONOMY,
    });


    expect(commandResponse).toEqual(response.data);
  });
});