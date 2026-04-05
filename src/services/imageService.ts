import { GoogleGenAI } from "@google/genai";

export async function generateScreensaver() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-image-preview',
    contents: {
      parts: [
        {
          text: "A professional, high-resolution 4K wallpaper for a laptop screensaver. The background is a deep, solid black. In the center, there is a bold, italicized, uppercase logo that says 'BF TUNING'. The 'BF' is in a vibrant neon green color (#2cff05), and 'TUNING' is in a clean, solid white. Below 'BF TUNING', in a smaller, clean, sans-serif font, it says 'PERFORMANCE REMAPPING' in a subtle grey color. The overall design is sleek, high-contrast, and modern, representing a high-end automotive performance tuning brand.",
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
        imageSize: "4K"
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}
