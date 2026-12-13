import { schemaToPromptInstructions, type CompletionRequest } from './types.js';

const models = [
  { id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra', input: 8, output: 40 },
  { id: 'gpt-6.2-astra', name: 'GPT-6.2 Astra', input: 8, output: 40 },
  { id: 'gpt-6.2-sol', name: 'GPT-6.2 Sol', input: 2, output: 10 },
  { id: 'gpt-6.1-sol', name: 'GPT-6.1 Sol', input: 2, output: 10 },
  { id: 'gpt-6.1-terra', name: 'GPT-6.1 Terra', input: 1, output: 5 },
  { id: 'gpt-6-astra', name: 'GPT-6 Astra', input: 10, output: 50 },
  { id: 'gpt-6-sol', name: 'GPT-6 Sol', input: 2, output: 10 },
  { id: 'gpt-6-luna', name: 'GPT-6 Luna', input: 0.1, output: 0.5 },
];

export const GPT6_MODELS = models.map(({ id, name, input, output }) => ({
  id: `openai/${id}`,
  apiModelId: id,
  name,
  family: 'openai',
  contextLength: 1050000,
  pricing: { inputPer1M: input, outputPer1M: output },
  supportsBatchPricing: true,
}));

export function getGPT6ChatOptions(request: CompletionRequest) {
  const instructions = request.structuredOutput
    ? schemaToPromptInstructions(request.structuredOutput.schema)
    : null;

  return {
    reasoning_effort: 'low',
    messages: [
      { role: 'system', content: request.systemPrompt },
      {
        role: 'user',
        content: instructions ? `${request.userPrompt}\n\n${instructions}` : request.userPrompt,
      },
    ],
    ...(instructions ? { response_format: { type: 'json_object' } } : {}),
  };
}
