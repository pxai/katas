export interface TennisGame {
  wonPoint(playerName: string): void;
  getScore(): string;
}

export class TennisGame2 implements TennisGame {
  P1point: number = 0;
  P2point: number = 0;

  P1res: string = '';
  P2res: string = '';

  private player1Name: string;
  private player2Name: string;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
  }

  getScore(): string {
    if (this.P1point === this.P2point) {
      return this.equalScore(this.P1point);
    }

    const difference = this.P1point - this.P2point;

    if (difference >= 2 && this.P1point >= 4) {
      return 'Win for player1';
    }
    if (difference <= -2 && this.P2point >= 4) {
      return 'Win for player2';
    }
    if (difference === 1 && this.P2point >= 3) {
      return 'Advantage player1';
    }
    if (difference === -1 && this.P1point >= 3) {
      return 'Advantage player2';
    }

    return `${this.scoreName(this.P1point)}-${this.scoreName(this.P2point)}`;
  }

  private equalScore(score: number): string {
    return ['Love-All', 'Fifteen-All', 'Thirty-All'][score] || 'Deuce';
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