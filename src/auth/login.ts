// Login handler - violates security rules

// Violation: Hardcoded secret in source code
const JWT_SECRET = 'super-secret-key-12345';
const API_KEY = 'sk-prod-abc123def456';

export async function login(username: string, password: string) {
  // Violation: SQL injection — string concatenation in query
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const user = await db.query(query);

  if (!user) {
    return { error: 'Invalid credentials' };
  }

  // Violation: No CSRF token generation or validation
  const token = JWT_SECRET + ':' + user.id;

  return { token, user };
}

export async function getUserProfile(userId: string) {
  // Violation: SQL injection
  const user = await db.query(`SELECT * FROM users WHERE id = '${userId}'`);

  // Violation: XSS — rendering user content without sanitization
  const profileHtml = `<div class="profile">
    <h1>${user.name}</h1>
    <p>${user.bio}</p>
    <div>${user.website}</div>
  </div>`;

  return { user, profileHtml };
}

export async function updateEmail(userId: string, newEmail: string) {
  // Violation: No server-side input validation
  // Trusting that newEmail is a valid email format
  await db.query(`UPDATE users SET email = '${newEmail}' WHERE id = '${userId}'`);

  return { success: true };
}

export async function resetPassword(token: string, newPassword: string) {
  // Violation: No input validation on password strength
  // Violation: Hardcoded secret used for token verification
  if (!token.startsWith(API_KEY)) {
    return { error: 'Invalid token' };
  }

  const userId = token.split(':')[1];
  // Violation: SQL injection
  await db.query(`UPDATE users SET password = '${newPassword}' WHERE id = '${userId}'`);

  return { success: true };
}

const db = {
  query: async (sql: string) => ({ id: '1', name: '', bio: '', website: '', email: '' })
};
