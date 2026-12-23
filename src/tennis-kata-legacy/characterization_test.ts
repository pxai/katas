import { TennisGame2 } from './index';

describe('TennisGame2 characterization', () => {
  const scoreAfter = (player1Points: number, player2Points: number): string => {
    const game = new TennisGame2('player1', 'player2');

    for (let point = 0; point < player1Points; point++) {
      game.wonPoint('player1');
    }
    for (let point = 0; point < player2Points; point++) {
      game.wonPoint('player2');
    }

    return game.getScore();
  };

  it('reports Love-All before any points are scored', () => {
    expect(scoreAfter(0, 0)).toBe('Love-All');
  });

  it('reports the regular named score for an unequal early score', () => {
    expect(scoreAfter(2, 1)).toBe('Thirty-Fifteen');
  });

  it('reports Deuce and then Advantage after a tie at three or more points', () => {
    expect(scoreAfter(3, 3)).toBe('Deuce');
    expect(scoreAfter(4, 3)).toBe('Advantage player1');
  });

  it('reports a win after reaching four points with a lead of two', () => {
    expect(scoreAfter(7, 5)).toBe('Win for player1');
  });
});
