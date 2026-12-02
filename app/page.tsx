import { auth } from "@/auth";
import { Main, Card } from "@/components/styling";
import SignIn from "@/components/SignIn";
import UserCard from "@/components/UserInfo";
import UserDisplay from "@/components/UserInfo";

export default async function Home() {
  const session = await auth();  // Gets the signed-in user's session

  return (
    <Main>
      <Card>
        {session && session.user? (   // show user info if signed in, otherwise the sign-in screen 
          <UserDisplay user = {session.user} 
          />
        ) : (
          <SignIn />
        )}
      </Card>
    </Main>
  );
}