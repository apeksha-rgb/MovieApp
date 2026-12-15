export async function handler(event) {
  const token = process.env.TMDB_READ_ACCESS_TOKEN || process.env.TMDB_API_KEY;
  const endpoint = event.queryStringParameters?.endpoint || "/movie/popular?language=en-US";

  if (!token) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "TMDB token missing on server" }),
    };
  }

  // Sirf relative TMDB path allow karein (safety ke liye)
  const cleanPath = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `https://api.themoviedb.org/3${cleanPath}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    return {
      statusCode: response.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Failed to fetch from TMDB" }),
    };
  }
}