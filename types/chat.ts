export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export type Segment =
  | { type: 'text'; content: string }
  | { type: 'code'; lang: string; content: string };