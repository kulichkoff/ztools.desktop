import { InvalidTimeException } from './errors';

export class Time {
  #totalSeconds: number;

  public get hours(): number {
    return Math.floor(this.#totalSeconds / 3600);
  }

  public get minutes(): number {
    return Math.floor((this.#totalSeconds % 3600) / 60);
  }

  public get seconds(): number {
    return Math.floor(this.#totalSeconds % 60);
  }

  public get totalSeconds(): number {
    return this.#totalSeconds;
  }

  constructor(seconds: number) {
    if (seconds < 0 || seconds > 3600 * 24) {
      throw new InvalidTimeException();
    }
    this.#totalSeconds = seconds;
  }

  /**
   * 24-hour (e.g., 14:15:49) representation
   */
  public into24H(): string {
    return `${this.hours.toString().padStart(2, '0')}:${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')}`;
  }

  /**
   * 12-hour (e.g., 2:15:02 PM) representation
   */
  public into12H(): string {
    const suffix = this.hours >= 12 ? 'PM' : 'AM';
    return `${this.hours.toString().padStart(1, '0')}:${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')} ${suffix}`;
  }
}
