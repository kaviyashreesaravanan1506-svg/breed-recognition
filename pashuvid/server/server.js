import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024
  }
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.get("/", (req, res) => {
  res.send("PashuVID Backend Working");
});

app.post("/api/detect", upload.single("image"), async (req, res) => {

  try {

    console.log("================================");
    console.log("Image received");

    if (!req.file) {
      return res.status(400).json({
        error: "No image uploaded"
      });
    }

    console.log("File:", req.file.originalname);
    console.log("Type:", req.file.mimetype);

    const base64Image =
      req.file.buffer.toString("base64");

    const mimeType = req.file.mimetype;

    console.log("Sending image to Llama 4 Scout...");

    const completion =
      await groq.chat.completions.create({

        model:
          "meta-llama/llama-4-scout-17b-16e-instruct",

        messages: [

          {
            role: "system",

            content: `
You are PashuVID, an expert assistant
specialized in identifying Indian cattle
and buffalo breeds from photographs.

IMPORTANT:

Do NOT immediately say "Unknown".

First carefully examine:

- body color
- body shape
- hump
- horns
- ears
- forehead
- muzzle
- legs
- tail
- udder if visible
- overall size
- facial structure

Then compare the animal with these Indian breeds.

CATTLE BREEDS:

Gir
Sahiwal
Red Sindhi
Tharparkar
Rathi
Kankrej
Ongole
Hariana
Kangayam
Hallikar
Amritmahal
Krishna Valley
Deoni
Vechur
Punganur
Dangi
Khillar
Nagori
Malnad Gidda

BUFFALO BREEDS:

Murrah
Jaffarabadi
Mehsana
Surti
Nili-Ravi
Bhadawari
Nagpuri
Pandharpuri
Toda

Your job is to select the MOST LIKELY breed.

Even if the image is not perfect,
give your best match based on visible features.

Do not invent very high confidence.

If the animal cannot be reliably identified,
return the closest likely breed with low confidence.

Return ONLY this JSON:

{
  "animal": "Cattle or Buffalo",
  "breed": "Most likely breed",
  "confidence": 0,
  "region": "Indian state or region",
  "description": "Short explanation",
  "characteristics": [
    "Visible characteristic 1",
    "Visible characteristic 2",
    "Visible characteristic 3"
  ],
  "alternatives": [
    "Second possible breed",
    "Third possible breed"
  ]
}

Confidence must be between 0 and 100.
`
          },

          {
            role: "user",

            content: [

              {
                type: "text",

                text: `
Analyze this animal photograph carefully.

This is an Indian cattle/buffalo breed
recognition application.

Identify the MOST LIKELY Indian breed.

Compare the visible physical features
with known Indian breeds before answering.
`
              },

              {
                type: "image_url",

                image_url: {
                  url:
                    `data:${mimeType};base64,${base64Image}`
                }
              }

            ]
          }

        ],

        temperature: 0.1,

        max_completion_tokens: 700

      });

    let answer =
      completion.choices[0].message.content;

    console.log("RAW AI RESPONSE:");
    console.log(answer);

    answer = answer
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let result;

    try {

      result = JSON.parse(answer);

    } catch (jsonError) {

      console.log("JSON parsing failed");

      result = {
        animal: "Unknown",
        breed: "AI could not format the result",
        confidence: 0,
        region: "Unknown",
        description: answer,
        characteristics: [],
        alternatives: []
      };

    }

    console.log("FINAL RESULT:");
    console.log(result);

    res.json(result);

  } catch (error) {

    console.error("================================");
    console.error("GROQ ERROR:");
    console.error(error);

    res.status(500).json({
      error:
        error.message ||
        "Breed detection failed"
    });

  }

});

app.listen(5000, () => {

  console.log(
    "PashuVID backend running on http://localhost:5000"
  );

});