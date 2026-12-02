import { Avatar, Button } from "./styling";

type UserDetails = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export default function UserDisplay({ name, email, image }: UserDetails) {
  return (
    <>
      <Avatar src={image ?? ""} alt="Profile picture" />
      <h2> Welcom {name}!</h2>
      <p>Email : {email}</p>
      <Button href="/api/auth/signout">Sign out</Button>
    </>
  );
}