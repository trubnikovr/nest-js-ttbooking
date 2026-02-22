export interface PaymentService {
  selectMethod(bookingId: string, organizationId: string);

  issueTickets(bookingId: string, organizationId: string);

  payWithDeposit(bookingId: string, organizationId: string);
}
