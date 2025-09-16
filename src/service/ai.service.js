require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateCaption(base64ImageFile) {
  // Attach systemInstruction here 
  const model = ai.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: {
      role: "system",
      parts: [
        {
          text: `
          You are an expert in generating image captions.
          Generate only one short and concise caption.
          Always use emojis and hashtags naturally in the caption.
          `
        }
      ]
    }
  });

  const contents = [
    {
      role: "user",
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64ImageFile,
          },
        },
        { text: "Generate a short caption for this image." },
      ],
    },
  ];

  const response = await model.generateContent({ contents });
  return response.response.text();
}

module.exports = { generateCaption };
