const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get('/', (req, res) => {
  res.json({ status: 'Caption Generator API is running!' });
});

app.post('/api/generate-caption', async (req, res) => {
  try {
    const { image, style } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'No image provided' });
    }

    const stylePrompts = {
      funny: "Analyze this image and write a hilarious, witty caption. Keep it under 100 characters.",
      serious: "Analyze this image and write a thoughtful, meaningful caption. Keep it under 100 characters.",
      cute: "Analyze this image and write an adorable caption with emojis. Keep it under 100 characters."
    };

    const prompt = stylePrompts[style] || stylePrompts.funny;

    console.log(`Generating ${style} caption...`);

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: image } }
          ]
        }
      ],
      max_tokens: 300
    });

    const caption = response.choices[0].message.content;
    console.log('Caption generated:', caption);
    res.json({ caption });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Failed to generate caption', details: error.message });
  }
});

app.listen(port, () => {
  console.log(`🚀 Caption Generator API running on http://localhost:${port}`);
  console.log(`📸 Ready to analyze images!`);
});
