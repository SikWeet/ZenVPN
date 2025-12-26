import zxcvbn from "zxcvbn";

export function getPasswordStrength(password) {
    if (!password) {
        return {
            score: 0,
            percent: 0,
            label: "",
            color: "bg-slate-700",
        };
    }

    const result = zxcvbn(password);

    return {
        score: result.score, // 0–4
        percent: (result.score + 1) * 20,
        label:
            result.score <= 1
                ? "Слабый"
                : result.score === 2
                    ? "Нормальный"
                    : result.score === 3
                        ? "Хороший"
                        : "Надёжный",
        color:
            result.score <= 1
                ? "bg-red-500"
                : result.score === 2
                    ? "bg-amber-500"
                    : result.score === 3
                        ? "bg-blue-500"
                        : "bg-green-500",
    };
}
