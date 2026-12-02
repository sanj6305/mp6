import { User } from "next-auth";
import { Avatar, Button } from "./styling";




  export default function UserDisplay({ user }: { user: User })  {
    return (
      <>
        <Avatar src={user.image ?? ""} alt="Profile picture" />
        <h2> Welcom {user.name}!</h2>
        <p>Email : {user.email}</p>
        <Button href="/api/auth/signout">Sign out</Button>  {/* Uses Auth.js to go to sign-out page */}
      </>
    );
}