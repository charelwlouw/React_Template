import { useUserApi } from "../core/apiClient.js";
import { useAuth } from "../core/authContext.jsx";

export function useAuthApi() {
  const userApi = useUserApi();
  const auth = useAuth();

  async function login(username, password) {
    const response = await userApi.post("/users/login", {
      emailAddress: username,
      password: password
    });

    const parsed = parseLoginResponse(response);
    auth.login(parsed);
    return parsed;
  }

  function logout() {
    auth.logout();
  }

  return { login, logout };
}

function parseLoginResponse(response) {
  console.log("login response from API:", response);

  const rolesString = response.roles || response.Roles || "";
  const roles = rolesString
    .split("|")
    .map((r) => r.trim())
    .filter((r) => r.length > 0);

  const token = response.token || response.Token || null;
  const expiration = response.tokenExpiry || response.expiration || null;
  const userName =
    response.name && response.surname
      ? `${response.name} ${response.surname}`
      : response.user ||
        response.User ||
        response.name ||
        null;

  return {
    token,
    expiration,
    roles,
    userName,
    rawPayload: response
  };
}
