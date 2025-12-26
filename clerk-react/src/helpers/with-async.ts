export async function withAsync(fn) {
  try {
    if (typeof fn !== "function") {
      throw new Error("Expected a function");
    }
    const { data } = await fn();
    return {
      response: data,
      error: null,
    };
  } catch (error) {
    return {
      response: null,
      error: error as Error,
    };
  }
}
