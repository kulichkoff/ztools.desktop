import { symDiff } from '.';

describe('symDiff', () => {
  it('should return symmetric differences of numbers', () => {
    const cases: { a: number[]; b: number[]; expected: number[] }[] = [
      {
        a: [1, 2, 3, -6],
        b: [1, 4, 3, 2],
        expected: [-6, 4],
      },
      {
        a: [1, 2, 3, -6],
        b: [],
        expected: [1, 2, 3, -6],
      },
      {
        a: [],
        b: [1, 2, 3, -6],
        expected: [1, 2, 3, -6],
      },
      {
        a: [1, 2, 3],
        b: [1, 2, 3],
        expected: [],
      },
    ];
    cases.forEach((tc) => {
      expect(symDiff(tc.a, tc.b)).toEqual(tc.expected);
    });
  });
});
