import { api } from "./http";

export async function checkTokenAdmin() {
	try {
		await api.get("/admin/check_token");
		return true;
	} catch (err) {
		if (err.response?.status === 401) {
			return false;
	}
		throw err;
	}
}

export async function get_users() {
	const res = await api.get("/admin/users");
	return res.data;
}

export async function get_servers() {
	const res = await api.get("/admin/servers");
	return res.data;
}

export async function add_servers(data) {
	const res = await api.post("/admin/servers/add", data);
	return res.data
}