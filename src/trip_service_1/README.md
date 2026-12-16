# Trip Service refactoring

This kata refactors `TripService` so its behavior can be tested without calling
the session or trip data collaborators directly.

## Refactoring steps

1. **Characterize the existing behavior.** Add tests for an unauthenticated
   request (throws `UserNotLoggedInException`), a request for a non-friend (no
   trips), and a request for a friend (returns that user's trips). Also cover a
   friend who has not travelled.
2. **Replace collaborator calls with test-controlled behavior.** The
   characterization tests need to control the logged-in user and trip lookup.
   Inject those collaborators into `TripService` instead of calling global
   state and a static DAO.
3. **Introduce collaborator interfaces.** Define `Session` and
   `TripRepository` so the service depends on the operations it needs, not on
   concrete infrastructure classes.
4. **Adapt the existing collaborators.** Make `UserSession` implement
   `Session` and `TripDAO` implement `TripRepository`. Their current
   implementations still throw `CollaboratorCallException`, keeping
   infrastructure calls out of unit tests.
5. **Express the friendship rule on `User`.** Add `isFriendWith` and have the
   service use it to decide whether to query the repository.
6. **Keep tests isolated with in-memory collaborators.** Construct the service
   with a session backed by the test's `loggedUser` and a repository that
   returns the user's trips. This verifies the service behavior without
   invoking `UserSession` or `TripDAO`.

## Resulting design

`TripService` obtains the logged-in user from `Session`, rejects unauthenticated
requests, and asks `TripRepository` for trips only when the requested user is a
friend of the logged-in user. The tests cover these outcomes using simple
in-memory collaborators.
