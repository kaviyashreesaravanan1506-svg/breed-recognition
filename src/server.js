import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024
  }
});

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

app.post("/api/detect", upload.single("image"), async (req, res) => {
  try {
    // Check image
    if (!req.file) {
      return res.status(400).json({
        error: "Please upload an image."
      });
    }

    // Convert image to Base64
    const base64Image = req.file.buffer.toString("base64");

    const mimeType = req.file.mimetype;

    // Send image to Groq AI
    const completion = await groq.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",

      messages: [
        {
          role: "system",
          content: `
You are PashuVID, an AI expert in Indian
cattle and buffalo breeds.

Analyze the uploaded animal image.

Identify:
- Animal type
- Breed
- Confidence
- Region
- Description
- Characteristics

Return ONLY valid JSON.

Use this format:

{
  "animal": "Cattle",
  "breed": "Gir",
  "confidence": 85,
  "region": "Gujarat, India",
  "description": "Short description of the breed.",
  "characteristics": [
    "Characteristic 1",
    "Characteristic 2",
    "Characteristic 3"
  ]
}

If the image is not cattle or buffalo,
return:

{
  "animal": "Unknown",
  "breed": "Not identified",
  "confidence": 0,
  "region": "Unknown",
  "description": "The image is not an Indian cattle or buffalo.",
  "characteristics": []
}

Do not invent information.
`
        },

        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Identify the Indian cattle or buffalo breed in this image."
            },

            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`
              }
            }
          ]
        }
      ],

      temperature: 0.2,
      max_completion_tokens: 500
    });

    let answer = completion.choices[0].message.content;

    // Remove markdown if AI returns ```json
    answer = answer
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(answer);

    res.json(result);

  } catch (error) {

    console.error("AI ERROR:", error);

    res.status(500).json({
      error: error.message || "Breed detection failed."
    });
  }
});

app.listen(5000, () => {
  console.log(
    "PashuVID backend running on http://localhost:5000"
  );
});