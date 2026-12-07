import { TennisGame } from './TennisGame';

export class TennisGame1 implements TennisGame {
  private m_score1: number = 0;
  private m_score2: number = 0;


  wonPoint(playerName: string): void {
    if (playerName === 'player1')
      this.m_score1 += 1;
    else
      this.m_score2 += 1;
  }

  getScore(): string {
    if (this.m_score1 === this.m_score2) {
      return this.equalScore(this.m_score1)
    } else if (this.m_score1 >= 4 || this.m_score2 >= 4) {
      return  this.advantadge();
    }

    return this.currentScore();
  }
  
  private advantadge (): string {
    const minusResult = this.m_score1 - this.m_score2;
    const leader = minusResult > 0 ? '1' : '2';

    if (Math.abs(minusResult) === 1) return `Advantage player${leader}`;
    return `Win for player${leader}`;
  }

  private currentScore (): string {
    return `${this.scoreName(this.m_score1)}-${this.scoreName(this.m_score2)}`
  }

  private equalScore (score: number): string {
    return ['Love-All', 'Fifteen-All' , 'Thirty-All'][score] || 'Deuce'
  }

  private scoreName (score: number): string {
    return ['Love', 'Fifteen' , 'Thirty', 'Forty'][score]
  }
}
