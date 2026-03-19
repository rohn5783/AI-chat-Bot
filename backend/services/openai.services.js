import OpenAI from 'openai';


const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    
});



async function getAIResponse(message) {
 const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
        You are Rohit's portfolio assistant.
        Skills: React, Node.js, MongoDB, Rust, expressjs
        Projects: Chat App, Notes App
        Goal: Backend focused full stack developer
        `
      },
      { role: "user", content: message }
    ],
 });
 return response.data.choices[0].message.content;

} 
























export default openai;







