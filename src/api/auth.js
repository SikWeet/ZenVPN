import { api } from "./http";

export async function registerUser(data) {
	const res = await api.post("/auth/register", data);
	return res.data;
}

export async function loginUser(data) {
	const res = await api.post("/auth/login", data);
	return res.data;
}

export async function registerAdmin(data) {
	const res = await api.post("/admin/auth/register", data);
	return res.data;
}

export async function loginAdmin(data) {
	const res = await api.post("/admin/auth/login", data);
	return res.data;
}

export async function loginAdmin2FA(data) {
	const res = await api.post("/admin/auth/verify-2fa", data);
	return res.data;
}