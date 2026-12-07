import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const key = process.env.WEATHER_API_KEY || process.env.NEXT_PUBLIC_KEY;
  if (!key) {
    return res.status(503).json({ error: { message: "Weather API key not configured" } });
  }

  const q = (req.query.q as string) || "Chennai";
  const days = (req.query.days as string) || "3";

  const url = `https://api.weatherapi.com/v1/forecast.json?key=${encodeURIComponent(
    key
  )}&q=${encodeURIComponent(q)}&days=${encodeURIComponent(days)}`;

  try {
    const upstream = await fetch(url);
    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch {
    return res.status(502).json({ error: { message: "Upstream request failed" } });
  }
}
