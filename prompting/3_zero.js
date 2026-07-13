import 'dotenv/config';
import { env } from 'node:process';
import { OpenAI } from 'openai';

// const client = new OpenAI();
const client = new OpenAI({
  apiKey: env.OPENAI_API_KEY || ''
});

async function main() {
  const result = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'user',
        content: 'tell me what is 2 + 4',
      },
    ],
  });
  console.log(`Ans from OpenAI API:`, result.choices[0].message.content);
}

main();