import romanNumerals from './index';

describe('Roman Numerals', () => {
    const examples: Array<[number, string]> = [
        [1, 'I'],
        [2, 'II'],
        [3, 'III'],
        [4, 'IV'],
        [5, 'V'],
        [6, 'VI'],
        [8, 'VIII'],
        [9, 'IX'],
        [10, 'X'],
        [40, 'XL'],
        [50, 'L'],
        [90, 'XC'],
        [100, 'C'],
        [400, 'CD'],
        [500, 'D'],
        [900, 'CM'],
        [1000, 'M'],
        [846, 'DCCCXLVI'],
        [1999, 'MCMXCIX'],
        [2008, 'MMVIII']
    ];

    examples.forEach(([number, expected]) => {
        it(`converts ${number} to ${expected}`, () => {
            expect(romanNumerals(number)).toBe(expected);
        });
    });
});