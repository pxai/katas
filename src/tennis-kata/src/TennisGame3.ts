import { TennisGame } from './TennisGame';

export class TennisGame3 implements TennisGame {
  private p2: number = 0;
  private p1: number = 0;
  private p1N: string;
  private p2N: string;

  constructor(p1N: string, p2N: string) {
    this.p1N = p1N;
    this.p2N = p2N;
  }

  getScore(): string {
    if (this.normalMoment()) { return this.normalPoint(); } 
    
    return this.gamePoint();
  }

  normalMoment (): boolean {
    return this.p1 < 4 && this.p2 < 4 && !(this.p1 + this.p2 === 6)
  }

  normalPoint (): string {
    const p: string[] = ['Love', 'Fifteen', 'Thirty', 'Forty'];

    return (this.p1 === this.p2) ? p[this.p1] + '-All' : p[this.p1] + '-' + p[this.p2];
  }
  
  gamePoint (): string {
    if (this.p1 === this.p2) { return 'Deuce'; }

    return (((this.p1 - this.p2) * (this.p1 - this.p2)) === 1) 
      ? 'Advantage ' + this.morePoints() 
      : 'Win for ' + this.morePoints();
  }

  morePoints (): string {
    return this.p1 > this.p2 ? this.p1N : this.p2N;
  }

  wonPoint(playerName: string): void {
    if (playerName === 'player1')
      this.p1 += 1;
    else
      this.p2 += 1;
  }
}
