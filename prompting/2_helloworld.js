// import dotenv from "dotenv";
import 'dotenv/config'
import {OpenAI} from 'openai'

// dotenv.config();

const client = new OpenAI()


client.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: 'user', content: 'Hello, How are you?' }],
  }).then(response => {
    console.log(response.choices[0].message.content)
  });