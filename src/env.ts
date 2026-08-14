import { createEnv } from "@t3-oss/env-nextjs"
import * as z from "zod";

export const env = createEnv({
    server: {
        BACKEND_URL: z.url(),
        FRONT_URL: z.url(),
        API_URL: z.url(),
        AUTH_URL: z.url()
    },

    // test client url
    client: {
        NEXT_PUBLIC_FRONT_END_TEST: z.string(),
        NEXT_PUBLIC_BACKEND_URL: z.url()
    },

    runtimeEnv: {
        BACKEND_URL: process.env.BACKEND_URL,
        FRONT_URL: process.env.FRONT_URL,
        API_URL: process.env.API_URL,
        AUTH_URL: process.env.AUTH_URL,
        NEXT_PUBLIC_FRONT_END_TEST: process.env.NEXT_PUBLIC_FRONT_END_TEST,
        NEXT_PUBLIC_BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL
    }
})