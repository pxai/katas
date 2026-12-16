import "jest";
import UserNotLoggedInException from "../src/exception/UserNotLoggedInException";
import TripService from "../src/trip/TripService";
import User from "../src/user/User";
import UserSession from "../src/user/UserSession";

describe("TripServiceShould", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("throws when the user is not logged in", () => {
        jest.spyOn(UserSession, "getLoggedUser").mockReturnValue(null);

        expect(() => new TripService().getTripsByUser(new User()))
            .toThrow(UserNotLoggedInException);
    });

    it("returns no trips when the users are not friends", () => {
        jest.spyOn(UserSession, "getLoggedUser").mockReturnValue(new User());

        expect(new TripService().getTripsByUser(new User())).toEqual([]);
    });
});
