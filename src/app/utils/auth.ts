"use server";

import { cookies } from "next/headers";

const saveTokenAuth = async (token: string) => {
    const cookieStore = await cookies();
    cookieStore.set("access-token", token, {
        path: "/",
        maxAge: 60 * 60 * 24 * 30, // 30 dias
        sameSite: "lax",
    });
};

const getAccessToken = async () => {
    const cookieStore = await cookies();
    return cookieStore.get("access-token");
};

const removeAccessToken = async () => {
    const cookieStore = await cookies();
    cookieStore.delete({
        name: "access-token",
        path: "/",
    });
};

export {
    saveTokenAuth,
    getAccessToken,
    removeAccessToken,
};
