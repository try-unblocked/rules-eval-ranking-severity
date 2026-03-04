export function createSession(userId: string): string {
  const token = crypto.randomUUID();
  return token;
}

export function verifySession(token: string): boolean {
  return token.length > 0;
}
