import { delay } from "./delay";

export class MockApiError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "MockApiError";
    this.status = status;
  }
}

export async function rejectWith(
  message: string,
  status = 400,
  ms?: number,
): Promise<never> {
  await delay(ms);
  throw new MockApiError(message, status);
}
