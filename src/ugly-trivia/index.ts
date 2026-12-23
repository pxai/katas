type Category = 'Pop' | 'Science' | 'Sports' | 'Rock';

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

    constructor() {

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

        console.log(name + " was added");
        console.log("They are player number " + this.players.length);

        return true;
    }

    private howManyPlayers(): number {
        return this.players.length;
    }

    public roll(roll: number) {
        console.log(this.players[this.currentPlayer] + " is the current player");
        console.log("They have rolled a " + roll);

        if (this.inPenaltyBox[this.currentPlayer]) {
          if (roll % 2 != 0) {
            this.isGettingOutOfPenaltyBox = true;

            console.log(this.players[this.currentPlayer] + " is getting out of the penalty box");
            this.moveCurrentPlayer(roll);
            this.logCurrentLocationAndAskQuestion();
          } else {
            console.log(this.players[this.currentPlayer] + " is not getting out of the penalty box");
            this.isGettingOutOfPenaltyBox = false;
          }
        } else {
            this.moveCurrentPlayer(roll);
            this.logCurrentLocationAndAskQuestion();
        }
    }

    private moveCurrentPlayer(roll: number): void {
        this.places[this.currentPlayer] = this.places[this.currentPlayer] + roll;
        if (this.places[this.currentPlayer] > 11) {
            this.places[this.currentPlayer] = this.places[this.currentPlayer] - 12;
        }
    }

    private logCurrentLocationAndAskQuestion(): void {
        const category = this.currentCategory();
        console.log(this.players[this.currentPlayer] + "'s new location is " + this.places[this.currentPlayer]);
        console.log("The category is " + category);
        this.askQuestion(category);
    }

    private askQuestion(category: Category): void {
        console.log(this.questions[category].shift());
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
        console.log('Question was incorrectly answered');
        console.log(this.players[this.currentPlayer] + " was sent to the penalty box");
        this.inPenaltyBox[this.currentPlayer] = true;

        this.nextPlayer();
        return true;
    }

    public wasCorrectlyAnswered(): boolean {
        if (this.inPenaltyBox[this.currentPlayer]) {
            if (this.isGettingOutOfPenaltyBox) {
              console.log('Answer was correct!!!!');
              this.purses[this.currentPlayer] += 1;
              console.log(this.players[this.currentPlayer] + " now has " +
              this.purses[this.currentPlayer] + " Gold Coins.");

              var winner = this.didPlayerWin();
              this.nextPlayer();

              return winner;
            } else {
              this.nextPlayer();
              return true;
            }


          } else {

            console.log("Answer was corrent!!!!");

            this.purses[this.currentPlayer] += 1;
            console.log(this.players[this.currentPlayer] + " now has " +
                this.purses[this.currentPlayer] + " Gold Coins.");

            var winner = this.didPlayerWin();

            this.nextPlayer();

            return winner;
          }
    }

}