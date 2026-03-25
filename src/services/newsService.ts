import { GoogleGenAI, Type } from "@google/genai";
import { NewsArticle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function fetchFinanceNews(category: string = "General Finance"): Promise<NewsArticle[]> {
  try {
    const prompt = `Fetch the latest 10 news articles related to ${category} in the finance world. 
    Return them as a JSON array of objects with the following structure:
    - title: string
    - summary: string (brief, 1-2 sentences)
    - url: string (source link)
    - source: string (name of the news outlet)
    - publishedAt: string (ISO date if available, or relative time like "2 hours ago")
    - category: string (the category requested)
    
    Ensure the news is very recent (within the last 24-48 hours).`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              url: { type: Type.STRING },
              source: { type: Type.STRING },
              publishedAt: { type: Type.STRING },
              category: { type: Type.STRING },
            },
            required: ["title", "summary", "url", "source", "publishedAt", "category"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    
    const articles: NewsArticle[] = JSON.parse(text).map((a: any, index: number) => ({
      ...a,
      id: `${Date.now()}-${index}`,
    }));

    return articles;
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
}
