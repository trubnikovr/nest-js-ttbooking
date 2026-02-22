import {
  Entity,
  ManyToOne, JoinColumn, Column, OneToMany, AfterLoad, UpdateDateColumn
} from 'typeorm';
import { BaseEntity } from '@core/models/base-entity';
import { User } from '@modules/user/entities/user.entity';
 import { Issuer, OrderTicketStatus } from '../../../shared/types/FlightType';
import { OrderFlightTicketEntity } from '@modules/order-flight/entities/order-flight-ticket.entity';
import * as  _ from 'lodash';
import { Organization } from '@modules/organization/entities/organization.entity';
import { PaymentProviderEnum } from '@enums/paymentProvider.enum';

@Entity()
export class OrderFlightEntity extends BaseEntity {
  @ManyToOne(() => User, { eager: true, onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user: User;

  @OneToMany(() => OrderFlightTicketEntity, (ticket) => ticket.order, { cascade: true, eager: true })
  tickets: OrderFlightTicketEntity[];

  @Column({ type: 'uuid' })
  userId: string;
  //
  @Column({ type: 'varchar' })
  number: string;

  @Column({ type: 'varchar', default: '' })
  bookingToken: string;

  @Column({ type: 'enum', enum: OrderTicketStatus, default: OrderTicketStatus.PENDING })
  status: OrderTicketStatus;

  @Column({ type: 'varchar' })
  issuer: Issuer;

  @Column({ nullable: true })
  organizationId?: string

  @ManyToOne(() => Organization,  {
    onDelete: 'SET NULL', // If an organization is deleted, set the user's organizationId to null
    nullable: true, // Allow null for Super Admins
  })
  @JoinColumn({ name: 'organization_id' })
  organization?: Organization | null;

  @Column({ type: 'varchar', nullable: true})
  paymentProvider: PaymentProviderEnum

  @Column({ type: 'varchar', nullable: true})
  transaction: string

  @UpdateDateColumn({ type: 'timestamp', nullable: true  })
  paidAt: Date;

  statusText: string
  fullName: string
  total: number

  @AfterLoad()
  afterLoad() {
    this.total = _.sumBy(this.tickets || [], (t) => Number(t.price) || 0);

  }
}
