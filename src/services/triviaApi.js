// Base API endpoints
const BASE_URL = "https://opentdb.com/api.php";
const TOKEN_URL = "https://opentdb.com/api_token.php?command=request";

// Fetch a new session token from Open Trivia DB
export async function fetchToken() {
  const res = await fetch(TOKEN_URL);

  if (!res.ok) {
    throw new Error(`Failed to fetch token: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  // Return the token string
  return data.token;
}

// Fetch trivia questions from the API
export async function fetchQuestions(amount = 10, token) {
  const url = token
    ? `${BASE_URL}?amount=${amount}&type=multiple&token=${token}` // use token if available
    : `${BASE_URL}?amount=${amount}&type=multiple`; // fallback without token

  const res = await fetch(url);
  const data = await res.json();

  // If HTTP failed or API returned a response_code other than 0, throw error
  if (!res.ok || data.response_code !== 0) {
    const apiMessage =
      data.response_message || `API Error: ${res.status} ${res.statusText}`;
    throw new Error(apiMessage);
  }

  // Return the array of questions
  return data.results;
}
