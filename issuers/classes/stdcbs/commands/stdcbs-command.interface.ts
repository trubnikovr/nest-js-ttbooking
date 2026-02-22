export interface StdcbsCommandInterface<Q, R> {
  execute(query: Q): Promise<R>
}