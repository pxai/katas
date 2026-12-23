export interface TennisGame {
  wonPoint(playerName: string): void;
  getScore(): string;
}

export class TennisGame2 implements TennisGame {
  P1point: number = 0;
  P2point: number = 0;

  constructor(_player1Name: string, _player2Name: string) {
  }

  getScore(): string {
    if (this.P1point === this.P2point) {
      return this.P1point < 3
        ? `${this.scoreName(this.P1point)}-All`
        : 'Deuce';
    }

    const difference = this.P1point - this.P2point;

    if (this.P1point >= 4 || this.P2point >= 4) {
      if (difference >= 2) return 'Win for player1';
      if (difference <= -2) return 'Win for player2';
      return difference === 1
        ? 'Advantage player1'
        : 'Advantage player2';
    }

    return `${this.scoreName(this.P1point)}-${this.scoreName(this.P2point)}`;
  }

  private scoreName(score: number): string {
    return ['Love', 'Fifteen', 'Thirty', 'Forty'][score];
  }

  SetP1Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P1Score();
    }
  }

  SetP2Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P2Score();
    }
  }

  P1Score(): void {
    this.P1point++;
  }

  P2Score(): void {
    this.P2point++;
  }

  wonPoint(player: string): void {
    if (player === 'player1')
      this.P1Score();
    else
      this.P2Score();
  }
}