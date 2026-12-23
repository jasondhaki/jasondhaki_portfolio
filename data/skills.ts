/** Skills shown on the wiring map. Order is chosen to keep related wires close together. */
export const skills = [
  { id: "ts", label: "TypeScript" },
  { id: "next", label: "Next.js" },
  { id: "stripe", label: "Stripe" },
  { id: "postgres", label: "PostgreSQL" },
  { id: "llm", label: "LLM APIs" },
  { id: "rag", label: "RAG" },
  { id: "python", label: "Python" },
  { id: "fastapi", label: "FastAPI" },
  { id: "docker", label: "Docker" },
  { id: "redis", label: "Redis" },
  { id: "native", label: "React Native" },
  { id: "three", label: "Three.js" },
  { id: "cpp", label: "C++" },
  { id: "arduino", label: "Arduino" },
] as const;

export type SkillId = (typeof skills)[number]["id"];
