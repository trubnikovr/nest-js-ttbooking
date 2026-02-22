import { Injectable } from '@nestjs/common';
import { FlightsService } from '@modules/order-flight/issuers/interfaces/flights.interface';
import { StdcbsFlightsService } from '@modules/order-flight/issuers/classes/stdcbs/stdcbs.flights.service';
import { SearchFRQueryDto } from '@modules/order-flight/issuers/classes/stdcbs/commands/search-fr/search-fr.query.dto';
import { SelectFRQueryDto } from '@modules/order-flight/issuers/classes/stdcbs/commands/select-fr/select-fr.query.dto';
import { plainToInstance } from 'class-transformer';
import { FlightSearchDto } from '../../../../../mobile-api/dtos/flight-search.dto';
import { SearchResultService } from '@modules/order-flight/search-result.service';
import { BaseError } from '@core/exceptions/BaseError';
import { FlightGroupDto } from '@modules/order-flight/issuers/classes/stdcbs/dto/flight-group.dto';
import { ItineraryDto } from '@modules/order-flight/issuers/classes/stdcbs/dto/itinerary.dto';
import { FlightDto } from '@modules/order-flight/issuers/classes/stdcbs/dto/flight.dto';
import { PassengerType } from '@modules/order-flight/issuers/classes/stdcbs/enum/passenger-type.enum';
import _ = require("lodash");
import {
  SearchFlightsResponseDto
} from '@modules/order-flight/issuers/classes/stdcbs/commands/search-flights/search-flights.response.dto';
import { DeepPartial } from 'typeorm/common/DeepPartial';
import { SearchResultTicketEntity } from '@modules/order-flight/entities/search-result-ticket.entity';
import { ResultSearchFlight } from '../../../../../shared/types/FlightType';

@Injectable()
export class StdcbsFlightsAdapter implements FlightsService {

  constructor(
    private readonly stdcbsFlightsService: StdcbsFlightsService,
    private readonly searchResultService: SearchResultService,
  ) {
  }

  async search(query: FlightSearchDto, organizationId: string) {  // Use SearchFRQueryDto as it encompasses SearchFlights
     const dto = plainToInstance(SearchFRQueryDto, {
       ...query,
       organizationId: organizationId,
     }, {
      exposeDefaultValues: true, // Применяет дефолтные значения
      enableImplicitConversion: true, // Преобразует типы автоматически
    });

    const adultSeats = dto.seats.find(s => s.passengerType === PassengerType.ADULT)?.count ?? 0
    const childSeats = dto.seats.find(s => s.passengerType === PassengerType.CHILD)?.count ?? 0
    const childInfant = dto.seats.find(s => s.passengerType === PassengerType.INFANT)?.count ?? 0


    if (![adultSeats, childSeats, childInfant].some(Boolean)) {
      throw new BaseError('Должно быть выбрано хоть одно место');
    }

    const respond: SearchFlightsResponseDto = await this.stdcbsFlightsService.searchFlights(dto);


    const savedEntity = await this.searchResultService.create(
      {
        token: respond.token,
        respond: respond,
        adultSeatsCount: adultSeats,
        childSeatsCount: childSeats,
        infantSeatsCount: childInfant,
      }
    )
    if (respond?.messages?.message?.length > 0) {
      throw new BaseError(_.join(_.map(respond?.messages?.message, 'message'), ', '))
    }

    if (!respond?.token) {
      throw new BaseError("Token not found");
    }
    let flights: ResultSearchFlight[] = []

    let i = 0
    while (i < 5) {
      i++
      try {
        const result = await this.stdcbsFlightsService.searchResult({token: respond?.token, organizationId: organizationId});

        const filteredFlightsGroup: FlightGroupDto[] = _.filter(result.flightsGroup?.flightGroup ?? [], _flightGroup => !_flightGroup.closed);
        const allItineraries:
          FlightGroupDto[] & ItineraryDto[] = _.flatMap(filteredFlightsGroup, _flightGroup =>
          (_flightGroup.itineraries?.itinerary || []).map(itinerary => ({
            ...itinerary,
            ..._flightGroup,
            flightGroupToken: _flightGroup.token
          }))
        );

        const _allFlights:  FlightDto[] & FlightGroupDto[]   =_.flatMap(allItineraries, itineraries => (itineraries.flights?.flight || []).map(flight => ({
          ...flight,
          ...itineraries
        })));

        const _allFlightsWithSegments =_.flatMap(_allFlights, row => (row.segments.segment || []).map(flight => ({
          ...flight,
          ...row
        })));

        _.each(_allFlightsWithSegments, flight => {
          const adultSeatCount = _.get(
            _.find(_.get(flight, 'fares.fareSeats.fareSeat', []), f => f.passengerType === PassengerType.ADULT),
            'count',
            0 // Значение по умолчанию, если count не найдено
          );

           const childSeatCount = _.get(
            _.find(_.get(flight, 'fares.fareSeats.fareSeat', []), f => f.passengerType === PassengerType.CHILD),
            'count',
            0 // Значение по умолчанию, если count не найдено
          );
          const infantSeatCount = _.get(
            _.find(_.get(flight, 'fares.fareSeats.fareSeat', []), f => f.passengerType === PassengerType.INFANT),
            'count',
            0 // Значение по умолчанию, если count не найдено
          );

          let resultSearchFlight: ResultSearchFlight = {
            searchResultId: savedEntity.id,
            searchToken: result.token,
            carrierCode: flight.carrier.code,
            // @ts-ignore
            flightGroupToken: flight.flightGroupToken,
            carrierName: flight.carrier?.name,
            total: flight.fares?.fareTotal.total,
            infantSeatCount,
            childSeatCount,
            adultSeatCount,
            timeLimit: flight.timeLimit,
            flightNumber: flight.flightNumber,
            travelDuration: flight.travelDuration,
            serviceClass: flight.serviceClass,
            departure: {
              code: flight.locationBegin?.code,
              name: flight.locationBegin?.name,
              cityName: flight.cityBegin?.name,
              country: flight.countryBegin?.name,
              date: flight.dateBegin
            },
            arrival: {
              code: flight.locationEnd?.code,
              name: flight.locationEnd?.name,
              cityName: flight.cityEnd?.name,
              country: flight.countryEnd?.name,
              date: flight.dateEnd
            }
          }
          flights.push(resultSearchFlight)
        })

        break;
      } catch (e) {
        console.error(e)
      }
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    const uniqueData = _.uniqWith(flights, (a, b) => a.searchToken === b.searchToken && a.flightGroupToken === b.flightGroupToken);

    return uniqueData;
  }

  async getSearchResults(searchId: string, organizationId: string) {
    return this.stdcbsFlightsService.searchResult({
      token: searchId,
      organizationId
    });
  }

  async select(query: SelectFRQueryDto) { // Use SelectFRQueryDto as it encompasses SelectFlight
    const dto = plainToInstance(SelectFRQueryDto, query, {
      exposeDefaultValues: true, // Применяет дефолтные значения
      enableImplicitConversion: true, // Преобразует типы автоматически
    });
    return this.stdcbsFlightsService.selectFR(dto);
  }

  async getSelectionResults(searchResultId: string, organizationId: string) {
    return this.stdcbsFlightsService.selectResult({
      token: searchResultId,
      organizationId
    });
  }

  getRules(searchId: string) {
    throw new Error('Method getRules not implemented.');
  }


}
