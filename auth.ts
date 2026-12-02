import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

//got from slides
export const {handlers, auth}=NextAuth(
    {
        providers: [GitHub],
    }
)