import "jest";
import UserNotLoggedInException from "../src/exception/UserNotLoggedInException";
import Trip from "../src/trip/Trip";
import TripDAO from "../src/trip/TripDAO";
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

    it("returns trips when the users are friends", () => {
        const loggedUser = new User();
        const friend = new User();
        const trip = new Trip();
        friend.addFriend(loggedUser);
        friend.addTrip(trip);

        jest.spyOn(UserSession, "getLoggedUser").mockReturnValue(loggedUser);
        jest.spyOn(TripDAO, "findTripsByUser").mockImplementation(user => user.getTrips());

        expect(new TripService().getTripsByUser(friend)).toEqual([trip]);
    });
});
