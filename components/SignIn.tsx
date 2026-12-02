import { Button } from "./styling";

export default function SignIn() {
  return (
    <>
      <h1>CS303 OAuth App!</h1>
      <p>Sign in to see your GitHub profile</p>
      <Button href="/api/auth/signin">Sign in with GitHub</Button>
    </>
  );
}