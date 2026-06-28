// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI("AIzaSyAmBTr-SKuFsiv2I9JBFUPkoCnbuLCG6Hs");

// async function main(prompt) {
//   try {
//     const model = genAI.getGenerativeModel({ 
//       model: "gemini-2.5-flash" 
//     });
    
//     const result = await model.generateContent(prompt);
//     const response = await result.response;
//     const text = response.text();
    
//     console.log(text);
//     return text;
//   } catch (error) {
//     console.error("Error:", error);
//     throw error;
//   }
// }

// export default main;


import { GoogleGenerativeAI } from "@google/generative-ai";

// Read the API key from the .env file
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

async function main(prompt) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}

export default main;