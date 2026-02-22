export interface BookingService {
  create(query: any, organizationId: string);

  getResults(bookingId: string, organizationId: string);

  getDetails(bookingId: string, organizationId: string);

  getTickets(bookingId: string, organizationId: string);

  updateStatus(bookingId: string, organizationId: string);

  cancel(bookingId: string, organizationId: string);
}
