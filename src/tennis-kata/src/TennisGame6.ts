import { TennisGame } from './TennisGame';

export class TennisGame6 implements TennisGame {
  private player2Name : string;
  private player1Name : string;
  private player1Score: number;
  private player2Score: number;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
    this.player1Score = 0;
    this.player2Score = 0;
  }

  getScore(): string {
    if (this.player1Score == this.player2Score) {
      return {0: "Love-All", 1: "Fifteen-All", 2: "Thirty-All"}[this.player1Score] || "Deuce";
    } else if (this.player1Score >= 4 || this.player2Score >= 4) {
      return this.endGameScore();
    }
    
    return this.regularScore();
  }

  endGameScore(): string {
    const difference = this.player1Score - this.player2Score;
    const leadingPlayer = difference > 0 ? this.player1Name : this.player2Name;
    const result = Math.abs(difference) === 1 ? 'Advantage' : 'Win for';

    return `${result} ${leadingPlayer}`;
  }

  regularScore(): string {
    let score = (score: number) => ({ 0: "Love", 1: "Fifteen", 2: "Thirty" }[score] || "Forty");

    return score(this.player1Score) + "-" + score(this.player2Score);;
  }

  wonPoint(playerName: string): void {
    if (playerName === 'player1')
      this.player1Score += 1;
    else
      this.player2Score += 1;
  }
}
