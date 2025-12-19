export class DataFetchThrow extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DataFetchThrow';
  }
}
