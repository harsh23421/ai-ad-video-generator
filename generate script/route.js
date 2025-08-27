export const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "<YOUR_SITE_URL>", // Optional. Site URL for rankings on openrouter.ai.
    "X-Title": "<YOUR_SITE_NAME>", // Optional. Site title for rankings on openrouter.ai.
  },
});
import {NextResponse} from "next/server";
import OpenAI from 'openai';
import { GENERATE_SCRIPT_PROMPT } from "../../services/prompt";
export  async function POST(req) {
    const PROMPT=GENERATE_SCRIPT_PROMPT.replace('{topic}',userInput)
    const {userInput}=await req.json();

 {
  const completion = await openai.chat.completions.create({
    model: "google/gemini-2.0-flash-exp:free",
    messages: [
      {
        "role": "user",
        "content": [
          {
            "type": "text",
            "text": PROMPT
          },
          {
            "type": "image_url",
            "image_url": {
              "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Gfp-wisconsin-madison-the-nature-boardwalk.jpg/2560px-Gfp-wisconsin-madison-the-nature-boardwalk.jpg"
            }
          }
        ]
      }
    ],
    
  });

  console.log(completion.choices[0].message);
  return NextResponse.json(completion.choices[0].message?.content)
}

main();
}