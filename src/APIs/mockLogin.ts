export const mockLogin = (email: string, password: string) => {
  if (email === "admin@test.com" && password === "1234") {
    return { success: true }
  }
  return { success: false }
}