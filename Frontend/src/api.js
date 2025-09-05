export const askAI = async (question) => {
    try {
        const res = await fetch("http://localhost:4000/api/ai/summarize", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: question }),
        });
        return await res.json();
    } catch (err) {
        console.error(err);
        return { ok: false, answer: "Error connecting to backend" };
    }
};
