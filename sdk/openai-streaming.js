import 'dotenv/config';

import OpenAI from 'openai';

const client = new OpenAI();

async function init() {
  const stream = await client.responses.create({
    model: 'gpt-5.5',
    input: [
      {
        role: 'user',
        content: 'Tell me story and summary of Ironman',
      },
    ],
    stream: true,
  });

  for await (const event of stream) {
    if (event && event.delta) process.stdout.write(event.delta);
  }
}

init();

// ## Story of Iron Man
// *Iron Man* is the origin story of Tony Stark, The story is about redemption, responsibility, courage, and using intelligence for good instead of destruction.