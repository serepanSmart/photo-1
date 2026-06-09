// Future: Groq / OpenAI chat assistant, image tagging, style analysis

export interface AiChatMessage {
  content: string;
  role: 'assistant' | 'user';
}

export interface AiService {
  chat: (
    message: string,
    history: AiChatMessage[]
  ) => Promise<string>;
  tagImage: (imageUrl: string) => Promise<string[]>;
}

const stub: AiService = {
  chat: (_message, _history) => Promise.resolve(''),
  tagImage: (_imageUrl) => Promise.resolve([]),
};

export const aiService: AiService = stub;
