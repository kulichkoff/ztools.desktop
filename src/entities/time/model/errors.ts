export class InvalidTimeException extends Error {
  constructor() {
    super('Invalid time');
  }
}

export class InvalidTimeFormatException extends Error {
  constructor() {
    super('Invalid time format');
  }
}
