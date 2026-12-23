import { TennisGame2 } from './index';

describe('TennisGame2 golden master', () => {
  it('matches the recorded score for every pair of scores from 0 to 20', () => {
    const lines: string[] = [];

    for (let player1Score = 0; player1Score <= 20; player1Score++) {
      for (let player2Score = 0; player2Score <= 20; player2Score++) {
        const game = new TennisGame2('player1', 'player2');

        for (let point = 0; point < player1Score; point++) {
          game.wonPoint('player1');
        }
        for (let point = 0; point < player2Score; point++) {
          game.wonPoint('player2');
        }

        lines.push(`${player1Score}:${player2Score} -> ${game.getScore()}`);
      }
    }

    expect(lines.join('\n')).toMatchSnapshot();
  });
});
