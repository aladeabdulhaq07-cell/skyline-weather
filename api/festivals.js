export default async function handler(req, res) {
  const apiKey = process.env.FESTIVAL_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Festival service is not configured."
    });
  }

  try {
    const url = new URL(
      "https://api.tathaastuapi.com/v1/festivals/world/upcoming"
    );

    url.searchParams.set("limit", "20");

    const response = await fetch(url, {
      headers: {
        "X-API-Key": apiKey
      }
    });

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({
      error: "Unable to load festivals."
    });
  }
}