/**
 * 아티팩트 런타임이 주는 기능들. 아티팩트 밖(로컬 개발, 다른 호스트)에서는 전부 null이고,
 * 그 경우 UI는 해당 버튼을 숨긴 채로 정상 동작해야 한다.
 */

export interface SampleOptions {
  onText?: (e: { text: string; delta: string }) => void;
  signal?: AbortSignal;
  modelTier?: "quick" | "default" | "complex";
}

export type SampleFn = (
  input: string,
  opts?: SampleOptions,
) => Promise<{ text: string; truncated?: boolean }>;

export interface Tts {
  speak: (text: string, opts?: { voice?: string; language?: string; rate?: number }) => Promise<void>;
  stop: () => void;
  onState: (cb: (e: { state: string; reason?: string }) => void) => void;
}

interface ClaudeGlobal {
  use: (name: string) => Promise<unknown>;
}

const claudeGlobal = (): ClaudeGlobal | null => {
  const w = window as unknown as { claude?: ClaudeGlobal };
  return w.claude && typeof w.claude.use === "function" ? w.claude : null;
};

async function use<T>(name: string): Promise<T | null> {
  const c = claudeGlobal();
  if (!c) return null;
  try {
    return ((await c.use(name)) as T) ?? null;
  } catch {
    return null;
  }
}

export const getSample = () => use<SampleFn>("sample");
export const getTts = () => use<Tts>("tts");
