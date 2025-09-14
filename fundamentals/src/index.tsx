import { OpenAI } from 'openai';

const main = async () => {
  const prompt = 'I want to lose some weight and I am an IT engineer. Suggest me 7 day plan. Limit it in 100 words or less.';

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const response = await openai.chat.completions.create({
    model: 'gpt-5-mini',
    messages: [{ role: 'user', content: prompt }],
  });

  console.log(response.choices[0].message.content);
};

main();
