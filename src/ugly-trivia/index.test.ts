import { readFileSync } from 'fs';
import { join } from 'path';

import Game, { Output } from './index';

describe('ugly trivia golden master', () => {
    it('matches the recorded game output', () => {
        const outputLines: string[] = [];
        const output: Output = {
            log: jest.fn((message: string) => {
                outputLines.push(message);
            })
        };
        const game = new Game(output);
        game.add('Chet');
        game.add('Pat');
        game.add('Sue');

        for (let turn = 0; turn < 17; turn++) {
            game.roll(7);
            game.wasCorrectlyAnswered();
        }

        const goldenMaster = readFileSync(join(__dirname, 'GoldenMaster.txt'), 'utf8').trimEnd();
        expect(outputLines.join('\n')).toBe(goldenMaster);
    });
});