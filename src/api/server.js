import { api } from "./http";

export async function get_stats() {
	const res = await api.get("/admin/server/status");
	return res.data;
}