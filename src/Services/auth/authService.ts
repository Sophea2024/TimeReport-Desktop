export async function login(username: string, password: string) {
  if (!username.trim() || !password) {
    return null;
  }

  return window.database.authenticateUser(username, password);
}
