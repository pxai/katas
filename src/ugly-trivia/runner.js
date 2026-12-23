"use strict";
exports.__esModule = true;
var index_1 = require("./index");
var GameRunner = /** @class */ (function () {
    function GameRunner() {
    }
    GameRunner.main = function () {
        var game = new index_1["default"]();
        game.add("Chet");
        game.add("Pat");
        game.add("Sue");
        var notAWinner;
        do {
            game.roll(Math.floor(Math.random() * 6) + 1);
            if (Math.floor(Math.random() * 10) == 7) {
                notAWinner = game.wrongAnswer();
            }
            else {
                notAWinner = game.wasCorrectlyAnswered();
            }
        } while (notAWinner);
    };
    return GameRunner;
}());
exports.GameRunner = GameRunner;
GameRunner.main();
