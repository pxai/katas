import { TennisGame2 } from './index';

describe('TennisGame2 exploratory cases', () => {
  it('characterizes player2 advantage and a later player2 win', () => {
    const game = new TennisGame2('player1', 'player2');

    game.SetP1Score(3);
    game.SetP2Score(4);
    expect(game.getScore()).toBe('Advantage player2');

    game.P2Score();
    expect(game.getScore()).toBe('Win for player2');
  });

  it('characterizes Deuce and Advantage when points grow beyond the standard table', () => {
    const game = new TennisGame2('player1', 'player2');

    game.SetP1Score(8);
    game.SetP2Score(8);
    expect(game.getScore()).toBe('Deuce');

    game.P1Score();
    expect(game.getScore()).toBe('Advantage player1');

    game.P2Score();
    expect(game.getScore()).toBe('Deuce');
  });

  it('characterizes a close lead returning to advantage after play continues', () => {
    const game = new TennisGame2('player1', 'player2');

    game.SetP1Score(6);
    game.SetP2Score(4);
    expect(game.getScore()).toBe('Win for player1');

    game.P2Score();
    expect(game.getScore()).toBe('Advantage player1');
  });

  it('characterizes direct setters by producing the same score as wonPoint', () => {
    const wonPointGame = new TennisGame2('player1', 'player2');
    wonPointGame.wonPoint('player1');
    wonPointGame.wonPoint('player1');
    wonPointGame.wonPoint('player2');

    const setterGame = new TennisGame2('player1', 'player2');
    setterGame.SetP1Score(2);
    setterGame.SetP2Score(1);

    expect(setterGame.getScore()).toBe(wonPointGame.getScore());
    expect(setterGame.getScore()).toBe('Thirty-Fifteen');
  });
});
