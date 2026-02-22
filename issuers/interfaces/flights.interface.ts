export interface FlightsService {
  search(query: any,organizationId: string);

  getSearchResults(searchId: string, organizationId: string);

  select(query: any, organizationId: string);

  getSelectionResults(searchId: string, organizationId: string);

  getRules(searchId: string, organizationId: string);
}
