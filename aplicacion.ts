import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { generateText, streamText } from "ai";

const servicioAI = createOpenAICompatible({
  name: "MiServicioAI",
  baseURL: "http://127.0.0.1:1234/v1",
});

async function main() {
  const mensajito = await streamText({
    model: servicioAI("google/gemma-3-4b"),
    prompt: "Decirme el nombre de 10 animales raros",
  });

  for await (const respuestaStreaming of mensajito.textStream) {
    process.stdout.write(respuestaStreaming);
  }
}

main();

// pnpm init
// pnpm add -D @types/node tsx typescript
// pnpm add ai @ai-sdk/openai-compatible
// npx tsx nombre-de-tu-archivo.ts
