import {api} from "./http.js";

export async function getMe() {
    const res = await api.get("/users/me");
    return res.data;
}