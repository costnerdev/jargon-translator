"use server"

import { Agent, createClient, REGION_AU, Workforce } from "@relevanceai/sdk";

const client = createClient({
  apiKey: process.env.RELEVANCE_API_KEY as string,
  region: REGION_AU,
  project: process.env.RELEVANCE_PROJECT_ID as string,
});


export const translateText = async(inputMessage: string) => {
  const workforceId = "32c88a42-f93b-4c27-89f9-0f3be24d9bac"

  // Load the workforce
  const workforce = await Workforce.get(workforceId, client);

  // Start delegating
  const task = await workforce.sendMessage(inputMessage);

  // Listen for all messages (agent, user, and tool)
  task.addEventListener("message", ({ detail: { message } }) => {
    // use message helpers to determine the message
    if (message.isAgent()) {
      console.log("Agent:", message.text);
    } else if (message.isUser()) {
      console.log("User:", message.text);
    } else if (message.isTool()) {
      console.log("Tool:", message.status);
    }
  });

  // catching errors
  task.addEventListener("error", ({ detail: { message } }) => {
    console.error("Task error:", message);
  });
  
  task.addEventListener("updated", ({ detail }) => {
    console.log("Task updated:", detail);
  });
}

export const translateTextWithAgent = async (inputMessage: string) => {
  const agentId = "e628cbab-9c98-413d-adde-7b9151192de4";
  // Load an agent
  const agent = await Agent.get(agentId);
  // Start a conversation
  const task = await agent.sendMessage(inputMessage);

  // Return a Promise that resolves with the first agent message text
  return new Promise<string>((resolve, reject) => {
    const onMessage = ({ detail: { message } }) => {
      if (message.isAgent()) {
        task.unsubscribe();
        resolve(message.text);
      }
    };

    const onError = ({ detail: { message } }) => {
      task.unsubscribe();
      reject(new Error(message));
    };

    task.addEventListener("message", onMessage);
    task.addEventListener("error", onError);
  });
}
