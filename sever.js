import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 4 * 1024 * 1024
  }
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.post("/api/detect", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "Please upload an image"
      });
    }

    const base64Image = req.file.buffer.toString("base64");

    const mimeType = req.file.mimetype;

    const completion = await groq.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",

      messages: [
        {
          role: "system",
          content: `
You are PashuVID India, an AI assistant specialized in
Indian cattle and buffalo breeds.

Analyze the uploaded animal image.

Return the result in this exact JSON format:

{
  "animal": "Cattle or Buffalo",
  "breed": "Breed name",
  "confidence": 85,
  "region": "Indian region/state",
  "description": "Short description",
  "characteristics": [
    "Characteristic 1",
    "Characteristic 2",
    "Characteristic 3"
  ]
}

If the image is not a cattle or buffalo image,
return:

{
  "animal": "Unknown",
  "breed": "Not identified",
  "confidence": 0,
  "region": "Unknown",
  "description": "The uploaded image does not appear to contain an Indian cattle or buffalo.",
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
      max_completion_tokens: 700
    });

    const responseText =
      completion.choices[0].message.content;

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      result = {
        animal: "Unknown",
        breed: "Unable to parse result",
        confidence: 0,
        region: "Unknown",
        description: responseText,
        characteristics: []
      };
    }

    res.json(result);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "AI detection failed"
    });
  }
});

app.listen(5000, () => {
  console.log("PashuVID server running on http://localhost:5000");
});