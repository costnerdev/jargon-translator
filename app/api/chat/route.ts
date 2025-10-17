
import { convertToModelMessages, generateText, smoothStream, stepCountIs, streamText, tool, UIMessage } from "ai"
import z from "zod";
import { openai } from "@ai-sdk/openai";

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  // const model = openai("gpt-4o-mini")
  const model = openai("gpt-3.5-turbo")
  // const model = google("gemini-2.5-flash-lite")

  const result = generateText({
    model,
    messages: convertToModelMessages(messages),
    system: '',
    stopWhen: stepCountIs(5),
  })
}