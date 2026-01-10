export function getTimeLeft(expiresAt) {
	const now = new Date();
	const end = new Date(expiresAt);
	let diff = end.getTime() - now.getTime();

	if (diff <= 0) return "Подписка истекла";

	const minutes = Math.floor(diff / 1000 / 60);
	const hours = Math.floor(diff / 1000 / 60 / 60);
	const days = Math.floor(diff / 1000 / 60 / 60 / 24);
	const months = Math.floor(days / 30);

	if (minutes < 60) {
		return `${minutes} ${declineWord(minutes, ["минута", "минуты", "минут"])}`;
	} else if (hours < 24) {
		return `${hours} ${declineWord(hours, ["час", "часа", "часов"])}`;
	} else if (days <= 30) {
		return `${days} ${declineWord(days, ["день", "дня", "дней"])}`;
	} else {
		return `${months} ${declineWord(months, ["месяц", "месяца", "месяцев"])}`;
	}

	// функция склонения слов по-русски
	function declineWord(number, words) {
		const n = Math.abs(number) % 100;
		const n1 = n % 10;
		if (n > 10 && n < 20) return words[2];
		if (n1 > 1 && n1 < 5) return words[1];
		if (n1 === 1) return words[0];
		return words[2];
	}
}

export function getTimeLeftDetailed(expiresAt) {
	const now = new Date();
	const end = new Date(expiresAt);
	let diff = end.getTime() - now.getTime();

	if (diff <= 0) return "Подписка истекла";

	const totalMinutes = Math.floor(diff / 1000 / 60);
	const totalHours = Math.floor(totalMinutes / 60);
	const totalDays = Math.floor(totalHours / 24);
	const totalMonths = Math.floor(totalDays / 30);

	// функция склонения слов по-русски
	function declineWord(number, words) {
		const n = Math.abs(number) % 100;
		const n1 = n % 10;
		if (n > 10 && n < 20) return words[2];
		if (n1 > 1 && n1 < 5) return words[1];
		if (n1 === 1) return words[0];
		return words[2];
	}

	if (totalMinutes < 60) {
		return `${totalMinutes} ${declineWord(totalMinutes, ["минута", "минуты", "минут"])}`;
	} else if (totalHours < 24) {
		const hours = totalHours;
		const minutes = totalMinutes % 60;
		if (minutes === 0) {
			return `${hours} ${declineWord(hours, ["час", "часа", "часов"])}`;
		}
		return `${hours} ${declineWord(hours, ["час", "часа", "часов"])} ${minutes} ${declineWord(minutes, ["минута", "минуты", "минут"])}`;
	} else if (totalDays <= 30) {
		const days = totalDays;
		const hours = totalHours % 24;
		if (hours === 0) {
			return `${days} ${declineWord(days, ["день", "дня", "дней"])}`;
		}
		return `${days} ${declineWord(days, ["день", "дня", "дней"])} ${hours} ${declineWord(hours, ["час", "часа", "часов"])}`;
	} else {
		const months = totalMonths;
		const days = totalDays % 30;
		if (days === 0) {
			return `${months} ${declineWord(months, ["месяц", "месяца", "месяцев"])}`;
		}
		return `${months} ${declineWord(months, ["месяц", "месяца", "месяцев"])} ${days} ${declineWord(days, ["день", "дня", "дней"])}`;
	}
}