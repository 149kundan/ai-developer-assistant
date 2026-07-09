const express = require("express");
const cors = require("cors");

const { generateText } = require("ai");
const { groq } = require("@ai-sdk/groq");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

app.get("/test", (req, res) => {
    res.json({
        message: "Hello from the backend 🚀"
    });
});

app.post("/review", async (req, res) => {
    try {
        const { code } = req.body;
        const { text } = await generateText({
            model: groq("llama-3.3-70b-versatile"),

            prompt: `
You are a Senior Software Engineer.

Review the javascript code.

Return the response in Markdown.

Include:
1. Bugs
2. Performance
3. Readability
4. Best Practices
5. Improved Code
6. Overall Score

Code:

${code}
`
        });

        res.json({
            review: text
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            review: "Gemini is temporarily unavailable. Please try again in a few seconds."
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});