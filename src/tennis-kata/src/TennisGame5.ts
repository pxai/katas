import { TennisGame } from './TennisGame';

const SCORE_NAMES = ['Love', 'Fifteen', 'Thirty', 'Forty'];
const RESULT_NAMES = {
  deuce: 'Deuce',
  advantage1: 'Advantage player1',
  advantage2: 'Advantage player2',
  win1: 'Win for player1',
  win2: 'Win for player2'
};

export class TennisGame5 implements TennisGame {
  private player1Name: string;
  private player2Name: string;
  private player1Score: number;
  private player2Score: number;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
    this.player1Score = 0;
    this.player2Score = 0;
  }

  getScore(): string {
    let p1 = this.player1Score;
    let p2 = this.player2Score;

    while (p1 > 4 || p2 > 4) {
      p1--;
      p2--;
    }

    if (p1 === p2) {
      return this.getTiedScore(p1);
    }

    if (p1 >= 4 || p2 >= 4) {
      return this.getAdvantageOrWinScore(p1, p2);
    }

    return this.getRegularScore(p1, p2);

  }

  private getTiedScore(score: number): string {
    return score >= 3 ? RESULT_NAMES.deuce : `${SCORE_NAMES[score]}-All`;
  }

  private getAdvantageOrWinScore(p1: number, p2: number): string {
    const difference = p1 - p2;
    if (difference === 1) return RESULT_NAMES.advantage1;
    if (difference === -1) return RESULT_NAMES.advantage2;
    return difference > 0 ? RESULT_NAMES.win1 : RESULT_NAMES.win2;
  }

  private getRegularScore(p1: number, p2: number): string {
    return `${SCORE_NAMES[p1]}-${SCORE_NAMES[p2]}`;
  }

  wonPoint(playerName: string): void {
    if (playerName === 'player1')
      this.player1Score += 1;
    else
      this.player2Score += 1;
  }
}
