import {
  Entity,
  Column,
  ManyToOne, JoinColumn
} from 'typeorm';
import { BaseEntity } from '@core/models/base-entity';
import { OrderFlightEntity } from '@modules/order-flight/entities/order-flight.entity';

@Entity()
export class OrderFlightTicketEntity extends BaseEntity {
  @Column()
  ticketNumber: string;

  @Column()
  from: string;

  @Column()
  to: string;

  @Column()
  flightNumber: string;

  @Column()
  serviceClass: string;

  @Column()
  departureDate: string;

  @Column()
  departureTime: string;

  @Column()
  arrivalTime: string;

  @Column()
  status: string;

  @Column()
  baggage: string;

  @Column()
  cabinBags: string;

  @Column()
  passengerName: string;

  @Column()
  dateOfBirth: string;

  @Column()
  passportNumber: string;

  @Column({ default: 0, type: 'int'})
  price: number;

  @ManyToOne(() => OrderFlightEntity, (order) => order.tickets, { onDelete: "CASCADE" })
  @JoinColumn({ name: "order_id" })
  order: OrderFlightEntity;
}
