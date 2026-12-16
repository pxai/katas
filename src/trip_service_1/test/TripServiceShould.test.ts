import UserNotLoggedInException from "../src/exception/UserNotLoggedInException";
import Trip from "../src/trip/Trip";
import TripService from "../src/trip/TripService";
import User from "../src/user/User";

describe("TripServiceShould", () => {
    const registeredUser = new User();
    let loggedUser: User | null;
    let tripService: TripService;

    beforeEach(() => {
        loggedUser = registeredUser;
        tripService = new TripService(
            { getLoggedUser: () => loggedUser },
            { findTripsByUser: (user: User) => user.getTrips() },
        );
    });

    it("throws when the user is not logged in", () => {
        loggedUser = null;
        expect(() => tripService.getTripsByUser(new User()))
            .toThrow(UserNotLoggedInException);
    });

    it("returns no trips when the users are not friends", () => {
        const stranger = new User();
        stranger.addTrip(new Trip());

        expect(tripService.getTripsByUser(stranger)).toEqual([]);
    });

    it("returns trips when the users are friends", () => {
        const friend = new User();
        const trip = new Trip();
        friend.addFriend(registeredUser);
        friend.addTrip(trip);

        expect(tripService.getTripsByUser(friend)).toEqual([trip]);
    });

    it("returns no trips when a friend has not travelled", () => {
        const friend = new User();
        friend.addFriend(registeredUser);

        expect(tripService.getTripsByUser(friend)).toEqual([]);
    });
});
