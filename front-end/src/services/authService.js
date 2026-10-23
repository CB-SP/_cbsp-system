export const login = async (credentials) => {
  // Simular tempo de resposta da API
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const { email, password } = credentials;

  if (email === "admin@email.com" && password === "123456") {
    return {
      message: "Login realizado com sucesso",
      user: {
        id: 1,
        name: "Admin",
        email,
      },
      token: "fake-token-123",
    };
  }

  throw new Error("Credenciais inválidas");
};