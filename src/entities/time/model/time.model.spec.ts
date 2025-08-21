import { InvalidTimeException } from './errors';
import { Time } from './time.model';

describe('Time', () => {
  it('should throw an exception for negative seconds', () => {
    expect(() => {
      new Time(-2);
    }).toThrow(new InvalidTimeException());
  });

  it('should throw an exception for too big time', () => {
    expect(() => {
      new Time(3600 * 24 + 1);
    }).toThrow(new InvalidTimeException());
  });

  it('should return same total seconds', () => {
    const numbers = [5, 99, 1000, 3699, 3.5555555];
    numbers.forEach((n) => {
      const time = new Time(n);
      expect(time.totalSeconds).toBe(n);
    });
  });

  it('should display correct "HH:mm:ss" format', () => {
    let time = new Time(5);
    expect(time.into24H()).toBe('00:00:05');
    time = new Time(0);
    expect(time.into24H()).toBe('00:00:00');
    time = new Time(300);
    expect(time.into24H()).toBe('00:05:00');
    time = new Time(3600);
    expect(time.into24H()).toBe('01:00:00');
    time = new Time(36000);
    expect(time.into24H()).toBe('10:00:00');
    time = new Time(36078);
    expect(time.into24H()).toBe('10:01:18');
  });

  it('should display correct "h:mm:ss tt" format', () => {
    let time = new Time(5);
    expect(time.into12H()).toBe('0:00:05 AM');
    time = new Time(0);
    expect(time.into12H()).toBe('0:00:00 AM');
    time = new Time(300);
    expect(time.into12H()).toBe('0:05:00 AM');
    time = new Time(3600);
    expect(time.into12H()).toBe('1:00:00 AM');
    time = new Time(36000);
    expect(time.into12H()).toBe('10:00:00 AM');
    time = new Time(36078);
    expect(time.into12H()).toBe('10:01:18 AM');

    time = new Time(36000 + 3600 * 3);
    expect(time.into12H()).toBe('13:00:00 PM');
    time = new Time(36000 + 3600 * 2);
    expect(time.into12H()).toBe('12:00:00 PM');
  });
});
