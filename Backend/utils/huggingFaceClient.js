const fetch = (...args) => import("node-fetch").then(({default: fetch}) => fetch(...args));

async function callHuggingFace(model, payload) {
    const HF_API = `https://api-inference.huggingface.co/models/${model}`;
    const headers = {
        "Authorization": `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json"
    };

    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const res = await fetch(HF_API, {
                method: "POST",
                headers,
                body: JSON.stringify(payload),
            });

            if (res.status === 503) {
                console.log(`⏳ Model loading... retrying in 5s (attempt ${attempt})`);
                await new Promise(r => setTimeout(r, 5000));
                continue;
            }

            if (!res.ok) {
                const text = await res.text();
                throw new Error(text);
            }

            return await res.json();
        } catch (err) {
            console.error("❌ Hugging Face call failed:", err.message);
            if (attempt === 3) throw err;
            await new Promise(r => setTimeout(r, 5000));
        }
    }

    throw new Error("Model not responding after retries");
}

module.exports = { callHuggingFace };