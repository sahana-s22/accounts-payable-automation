import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function classifyInvoice(text: string) {
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: `Classify this invoice text and extract vendor name, invoice number, invoice date, total amount, and line items: ${text}`,
  });

  return response.output[0]?.content?.[0]?.text || "";
}
