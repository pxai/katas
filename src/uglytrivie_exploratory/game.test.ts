import { Game } from './game';

describe('Game exploratory behavior', () => {
    let game: Game;
    let log: jest.SpyInstance;

    beforeEach(() => {
        game = new Game();
        log = jest.spyOn(console, 'log').mockImplementation(() => {});
    });

    afterEach(() => {
        log.mockRestore();
    });

    const moveToPatTurn = () => {
        game.add('Sam');
        game.add('Pat');
        game.roll(1);
        game.wrongAnswer();
    };

    it('allows a roll when no players have been added', () => {
        game.roll(1);

        expect(log).toHaveBeenCalledWith('undefined is the current player');
        expect(log).toHaveBeenCalledWith("undefined's new location is NaN");
        expect(log).toHaveBeenCalledWith('The category is Rock');
    });

    it('produces NaN for the first player because their position is unset', () => {
        game.add('Sam');
        game.roll(1);

        expect(log).toHaveBeenCalledWith("Sam's new location is NaN");
        expect(log).toHaveBeenCalledWith('The category is Rock');
    });

    it('accepts a zero roll and leaves the next player at position zero', () => {
        moveToPatTurn();
        game.roll(0);

        expect(log).toHaveBeenCalledWith("Pat's new location is 0");
        expect(log).toHaveBeenCalledWith('The category is Pop');
    });

    it('wraps an oversized roll only once', () => {
        moveToPatTurn();
        game.roll(25);

        expect(log).toHaveBeenCalledWith("Pat's new location is 13");
        expect(log).toHaveBeenCalledWith('The category is Rock');
    });

    it('accepts a negative roll and moves the player off the board', () => {
        moveToPatTurn();
        game.roll(-1);

        expect(log).toHaveBeenCalledWith("Pat's new location is -1");
        expect(log).toHaveBeenCalledWith('The category is Rock');
    });

    it('accepts a fractional roll and places the player between spaces', () => {
        moveToPatTurn();
        game.roll(1.5);

        expect(log).toHaveBeenCalledWith("Pat's new location is 1.5");
        expect(log).toHaveBeenCalledWith('The category is Rock');
    });

    it('records NaN coins when the first player answers correctly', () => {
        game.add('Sam');
        game.roll(1);
        game.wasCorrectlyAnswered();

        expect(log).toHaveBeenCalledWith('Sam now has NaN Gold Coins.');
    });

    it('logs undefined after exhausting the fifty-question Rock queue', () => {
        game.add('Sam');

        for (let i = 0; i < 51; i++) {
            game.roll(1);
            game.wasCorrectlyAnswered();
        }

        expect(log).toHaveBeenCalledWith('Rock Question 49');
        expect(log.mock.calls.filter((call) => call[0] === undefined)).toHaveLength(1);
    });
});
