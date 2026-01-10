import { api } from "./http";

export async function get_subscription(uuid) {
	const res = await api.get(`/subscription/connection/${uuid}`);
	return res.data;
}