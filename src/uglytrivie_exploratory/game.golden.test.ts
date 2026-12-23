import { Game } from './game';

type Answer = 'correct' | 'wrong';

interface Turn {
    roll: number;
    answer: Answer;
}

const runGame = (players: string[], turns: Turn[]) => {
    const game = new Game();
    const log = jest.spyOn(console, 'log').mockImplementation(() => {});

    try {
        players.forEach((player) => game.add(player));
        turns.forEach((turn) => {
            game.roll(turn.roll);
            if (turn.answer == 'correct') {
                game.wasCorrectlyAnswered();
            } else {
                game.wrongAnswer();
            }
        });

        return log.mock.calls.map((call) => call[0]);
    } finally {
        log.mockRestore();
    }
};

describe('Game golden master runs', () => {
    it('captures a basic two-player run', () => {
        expect(runGame(['Sam', 'Pat'], [
            { roll: 1, answer: 'wrong' },
            { roll: 3, answer: 'correct' }
        ])).toMatchSnapshot();
    });

    it('captures players entering and leaving the penalty box', () => {
        expect(runGame(['Sam', 'Pat'], [
            { roll: 1, answer: 'wrong' },
            { roll: 1, answer: 'wrong' },
            { roll: 2, answer: 'correct' },
            { roll: 3, answer: 'correct' }
        ])).toMatchSnapshot();
    });

    it('captures unusual roll values during penalty-box play', () => {
        expect(runGame(['Sam', 'Pat'], [
            { roll: 1, answer: 'wrong' },
            { roll: 25, answer: 'wrong' },
            { roll: 0, answer: 'correct' },
            { roll: -1, answer: 'correct' }
        ])).toMatchSnapshot();
    });
});
