export const delay = (ms = 350): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
