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
});
