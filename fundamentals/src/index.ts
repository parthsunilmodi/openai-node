import { OpenAI } from 'openai';

// Create an instance of the OpenAI class
if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY is not set');
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const main = async () => {
  const prompt = 'I want to lose some weight and I am an IT engineer. Suggest me 7 day plan. Limit it in 100 words or less.';

  const response = await openai.chat.completions.create({
    model: 'gpt-5-mini',
    messages: [{ role: 'user', content: prompt }],
  });

  if (response.choices && response.choices[0]?.message?.content) {
    console.log(response.choices[0].message.content);
  } else {
    console.error('No response content received from OpenAI.');
  }
};

main();
