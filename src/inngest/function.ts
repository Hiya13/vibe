import dotenv from "dotenv";
dotenv.config();

import { createAgent } from "@inngest/agent-kit";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { inngest } from "./client";

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event }) => {
    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Helper function to call Gemini safely
    const generateSnippet = async (prompt: string): Promise<string> => {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    };

    // Prepare the prompt
    const prompt = `Write a Next.js & React snippet for: ${event.data.value || "a simple component"}`;

    // Generate the code snippet
    const output = await generateSnippet(prompt);

    return { output };
  }
);
