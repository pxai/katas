import { readFileSync } from 'fs';
import { join } from 'path';

import Game from './index';

describe('ugly trivia golden master', () => {
    it('matches the recorded game output', () => {
        const output: string[] = [];
        const consoleLog = jest.spyOn(console, 'log').mockImplementation((...messages) => {
            output.push(messages.join(' '));
        });

        try {
            const game = new Game();
            game.add('Chet');
            game.add('Pat');
            game.add('Sue');

            for (let turn = 0; turn < 17; turn++) {
                game.roll(7);
                game.wasCorrectlyAnswered();
            }

            const goldenMaster = readFileSync(join(__dirname, 'GoldenMaster.txt'), 'utf8').trimEnd();
            expect(output.join('\n')).toBe(goldenMaster);
        } finally {
            consoleLog.mockRestore();
        }
    });
});