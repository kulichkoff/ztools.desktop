export class NegativeTimeException extends Error {
  constructor() {
    super('Time must not be negative');
  }
}
