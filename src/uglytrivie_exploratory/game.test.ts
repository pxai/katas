import { Game } from './game';

describe('Game exploratory behavior', () => {
    it('produces NaN for the first player because their position is unset', () => {
        const log = jest.spyOn(console, 'log').mockImplementation(() => {});
        const game = new Game();

        try {
            game.add('Sam');
            game.roll(1);

            expect(log).toHaveBeenCalledWith("Sam's new location is NaN");
            expect(log).toHaveBeenCalledWith('The category is Rock');
        } finally {
            log.mockRestore();
        }
    });

    it('accepts a zero roll and leaves the next player at position zero', () => {
        const log = jest.spyOn(console, 'log').mockImplementation(() => {});
        const game = new Game();

        try {
            game.add('Sam');
            game.add('Pat');
            game.roll(1);
            game.wrongAnswer();
            game.roll(0);

            expect(log).toHaveBeenCalledWith("Pat's new location is 0");
            expect(log).toHaveBeenCalledWith('The category is Pop');
        } finally {
            log.mockRestore();
        }
    });

    it('wraps an oversized roll only once', () => {
        const log = jest.spyOn(console, 'log').mockImplementation(() => {});
        const game = new Game();

        try {
            game.add('Sam');
            game.add('Pat');
            game.roll(1);
            game.wrongAnswer();
            game.roll(25);

            expect(log).toHaveBeenCalledWith("Pat's new location is 13");
            expect(log).toHaveBeenCalledWith('The category is Rock');
        } finally {
            log.mockRestore();
        }
    });

    it('accepts a negative roll and moves the player off the board', () => {
        const log = jest.spyOn(console, 'log').mockImplementation(() => {});
        const game = new Game();

        try {
            game.add('Sam');
            game.add('Pat');
            game.roll(1);
            game.wrongAnswer();
            game.roll(-1);

            expect(log).toHaveBeenCalledWith("Pat's new location is -1");
            expect(log).toHaveBeenCalledWith('The category is Rock');
        } finally {
            log.mockRestore();
        }
    });

    it('accepts a fractional roll and places the player between spaces', () => {
        const log = jest.spyOn(console, 'log').mockImplementation(() => {});
        const game = new Game();

        try {
            game.add('Sam');
            game.add('Pat');
            game.roll(1);
            game.wrongAnswer();
            game.roll(1.5);

            expect(log).toHaveBeenCalledWith("Pat's new location is 1.5");
            expect(log).toHaveBeenCalledWith('The category is Rock');
        } finally {
            log.mockRestore();
        }
    });

    it('records NaN coins when the first player answers correctly', () => {
        const log = jest.spyOn(console, 'log').mockImplementation(() => {});
        const game = new Game();

        try {
            game.add('Sam');
            game.roll(1);
            game.wasCorrectlyAnswered();

            expect(log).toHaveBeenCalledWith('Sam now has NaN Gold Coins.');
        } finally {
            log.mockRestore();
        }
    });
});
