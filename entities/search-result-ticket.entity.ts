import { Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Column } from 'typeorm';
import { BaseEntity } from '@core/models/base-entity';
import {
  SearchFlightsResponseDto
} from '@modules/order-flight/issuers/classes/stdcbs/commands/search-flights/search-flights.response.dto';

const jsonTransformer = {
  to: (value: any) => JSON.stringify(value),
  from: (value: string) => {
    try {
      return JSON.parse(value);
    } catch {
      return {};
    }
  }
};
@Entity()
export class SearchResultTicketEntity extends BaseEntity{

  @Column("text",  { default: null })
  token: string

  @Column("text", { default: '{}', transformer: jsonTransformer })
  respond: SearchFlightsResponseDto

  @Column("text", { default: '{}', transformer: jsonTransformer })
  bookingResponse: any

  @Column("int", { default: 0 })
  adultSeatsCount: number

  @Column("int", { default: 0 })
  childSeatsCount: number

  @Column("int", { default: 0 })
  infantSeatsCount: number

  @Column("text", { default: '{}', transformer: jsonTransformer })
  errors: any
}
