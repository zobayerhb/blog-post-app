import { cookies } from "next/headers";
import { env } from "../env";

const AUTH_URL = env.AUTH_URL

export const userServices = {
    getSession: async function () {
        try {
            // const getSession = await authClient.getSession();
            const cookieStore = await cookies()
            // console.log("To string", cookieStore.toString())

            const getUserProfile = await fetch(`${AUTH_URL}/get-session`, {
                headers: {
                    Cookie: cookieStore.toString()
                },
                cache: "no-store"
            });
            const getUserProfileData = await getUserProfile.json();

            return { data: getUserProfileData, error: null }

        }
        catch (error) {
            return { data: null, error: { message: "Session not found" } }
        }
    }
}