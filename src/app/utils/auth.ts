"use server";

import { cookies } from "next/headers";

const saveTokenAuth = async (token: string) => {
    const cookieStore = await cookies();
    cookieStore.set("access-token", token);
};

const getAccessToken = async () => {
    const cookieStore = await cookies();
    return cookieStore.get("access-token");
};

const removeAccessToken = async () => {
    const cookieStore = await cookies();
    cookieStore.delete("access-token");
};

export {
    saveTokenAuth,
    getAccessToken,
    removeAccessToken,
};
