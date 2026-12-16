import CollaboratorCallException from "../exception/CollaboratorCallException";
import Session from "./Session";
import User from "./User";

class UserSession implements Session {
    public getLoggedUser(): User | null {
        throw new CollaboratorCallException(
            "UserSession.getLoggedUser() should not be called in an unit test",
        );
    }
}

export default new UserSession();
