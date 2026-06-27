// Reserved for future admin authentication + dashboard APIs.

export async function loginAdmin(_email: string, _password: string): Promise<void> {
  return Promise.reject(new Error('Admin service not implemented yet.'));
}

