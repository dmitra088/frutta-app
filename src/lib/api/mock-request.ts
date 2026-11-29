type MockRequestOptions = {
  latency?: number;
};

const DEFAULT_LATENCY_MS = 450;
const LATENCY_JITTER_MS = 250;

function wait(milliseconds: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, milliseconds));
}

function clone<T>(value: T): T {
  return value === undefined ? value : (JSON.parse(JSON.stringify(value)) as T);
}

export async function mockRequest<T>(
  handler: () => T,
  { latency = DEFAULT_LATENCY_MS }: MockRequestOptions = {},
): Promise<T> {
  await wait(latency + Math.round(Math.random() * LATENCY_JITTER_MS));
  return clone(handler());
}
