import {api} from "./http.js";

export async function checkTokenUser() {
	try {
		await api.get("/users/check_token");
		return true;
	} catch (err) {
		if (err.response?.status === 401) {
			return false;
	}
		throw err;
	}
}

export async function getMe() {
	const res = await api.get("/users/me");
	return res.data;
}