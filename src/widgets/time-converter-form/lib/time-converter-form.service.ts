import { Time } from '@/entities/time/model/time.model';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TimeConverterFormService {
  #time = new Time(0);

  // TODO add tests
  public updateTime(time: number | string): void {
    try {
      if (typeof time === 'number') {
        this.#time = new Time(time);
      } else {
        this.#time = Time.from24H(time);
      }
    } catch (error) {
      console.warn('Update time failed', { time, error });
      this.#time = new Time(0);
    }
  }

  public getSeconds(): number {
    return this.#time.totalSeconds;
  }

  public get24H(): string {
    return this.#time.into24H();
  }

  public get12H(): string {
    return this.#time.into12H();
  }
}
