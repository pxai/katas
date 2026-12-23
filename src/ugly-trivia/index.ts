type Category = 'Pop' | 'Science' | 'Sports' | 'Rock';

export interface Output {
    log(message: string): void;
}

export default class Game {

    private players: Array<string> = [];
    private places: Array<number> = [];
    private purses: Array<number> = [];
    private inPenaltyBox: Array<boolean> = [];
    private currentPlayer: number = 0;
    private isGettingOutOfPenaltyBox: boolean = false;

    private readonly questions: Record<Category, Array<string>> = {
        Pop: [],
        Science: [],
        Sports: [],
        Rock: []
    };
    private readonly categories: { [place: number]: Category } = {
        0: 'Pop',
        4: 'Pop',
        8: 'Pop',
        1: 'Science',
        5: 'Science',
        9: 'Science',
        2: 'Sports',
        6: 'Sports',
        10: 'Sports'
    };

    constructor(private readonly output: Output = console) {

        for (let i = 0; i < 50; i++) {
            this.questions.Pop.push("Pop Question " + i);
            this.questions.Science.push("Science Question " + i);
            this.questions.Sports.push("Sports Question " + i);
            this.questions.Rock.push(this.createRockQuestion(i));
          }
    }

    private createRockQuestion(index: number): string {
        return "Rock Question " + index;
    }

    public add(name: string): boolean {
        this.players.push(name);
        this.places[this.howManyPlayers()] = 0;
        this.purses[this.howManyPlayers()] = 0;
        this.inPenaltyBox[this.howManyPlayers()] = false;

        this.output.log(name + " was added");
        this.output.log("They are player number " + this.players.length);

        return true;
    }

    private howManyPlayers(): number {
        return this.players.length;
    }

    public roll(roll: number) {
        this.output.log(this.players[this.currentPlayer] + " is the current player");
        this.output.log("They have rolled a " + roll);

        if (this.inPenaltyBox[this.currentPlayer]) {
            if (roll % 2 != 0) {
                this.isGettingOutOfPenaltyBox = true;
                this.output.log(this.players[this.currentPlayer] + " is getting out of the penalty box");
            } else {
                this.output.log(this.players[this.currentPlayer] + " is not getting out of the penalty box");
                this.isGettingOutOfPenaltyBox = false;
                return;
            }
        }

        this.moveCurrentPlayer(roll);
        this.logCurrentLocationAndAskQuestion();
    }

    private moveCurrentPlayer(roll: number): void {
        this.places[this.currentPlayer] = this.places[this.currentPlayer] + roll;
        if (this.places[this.currentPlayer] > 11) {
            this.places[this.currentPlayer] = this.places[this.currentPlayer] - 12;
        }
    }

    private logCurrentLocationAndAskQuestion(): void {
        const category = this.currentCategory();
        this.output.log(this.players[this.currentPlayer] + "'s new location is " + this.places[this.currentPlayer]);
        this.output.log("The category is " + category);
        this.output.log(this.questions[category].shift());
    }

    private currentCategory(): Category {
        return this.categories[this.places[this.currentPlayer]] || 'Rock';
    }

    private didPlayerWin(): boolean {
        return !(this.purses[this.currentPlayer] == 6)
    }

    private nextPlayer(): void {
        this.currentPlayer += 1;
        if (this.currentPlayer == this.players.length)
            this.currentPlayer = 0;
    }

    public wrongAnswer(): boolean {
        this.output.log('Question was incorrectly answered');
        this.output.log(this.players[this.currentPlayer] + " was sent to the penalty box");
        this.inPenaltyBox[this.currentPlayer] = true;

        this.nextPlayer();
        return true;
    }

    public wasCorrectlyAnswered(): boolean {
        if (this.inPenaltyBox[this.currentPlayer]) {
            if (this.isGettingOutOfPenaltyBox) {
              this.output.log('Answer was correct!!!!');
              this.purses[this.currentPlayer] += 1;
              this.output.log(this.players[this.currentPlayer] + " now has " +
              this.purses[this.currentPlayer] + " Gold Coins.");

              var winner = this.didPlayerWin();
              this.nextPlayer();

              return winner;
            } else {
              this.nextPlayer();
              return true;
            }


          } else {

            this.output.log("Answer was corrent!!!!");

            this.purses[this.currentPlayer] += 1;
            this.output.log(this.players[this.currentPlayer] + " now has " +
                this.purses[this.currentPlayer] + " Gold Coins.");

            var winner = this.didPlayerWin();

            this.nextPlayer();

            return winner;
          }
    }

}