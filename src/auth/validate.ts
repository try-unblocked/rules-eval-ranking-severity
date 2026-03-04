export function validateInput(input: unknown): void {
  if (!input || typeof input !== 'object') {
    throw new Error('Invalid input');
  }
}
