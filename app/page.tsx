import { auth } from "@/auth";
import { Main, Card } from "@/components/styling";
import SignIn from "@/components/SignIn";
import UserCard from "@/components/UserInfo";
import UserDisplay from "@/components/UserInfo";

export default async function Home() {
  const session = await auth();

  return (
    <Main>
      <Card>
        {session && session.user? (
          <UserDisplay
            name={session.user.name}
            email={session.user.email}
            image={session.user.image}
          />
        ) : (
          <SignIn />
        )}
      </Card>
    </Main>
  );
}