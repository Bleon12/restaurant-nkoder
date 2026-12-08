const express = require("express");
const path = require("path");
const https = require("https");

const app = express();
const PORT = Number(process.env.PORT) || 3847;
const HOST = process.env.HOST || "127.0.0.1";

app.use(express.static(path.join(__dirname)));

const fetchJson = (url) =>
  new Promise((resolve, reject) => {
    https
      .get(url, (response) => {
        let data = "";
        response.on("data", (chunk) => {
          data += chunk;
        });
        response.on("end", () => {
          try {
            const parsed = JSON.parse(data);
            resolve(parsed);
          } catch (error) {
            reject(new Error("Invalid JSON from Instagram API"));
          }
        });
      })
      .on("error", reject);
  });

app.get("/api/instagram-feed", async (_req, res) => {
  const userId = process.env.INSTAGRAM_USER_ID;
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!userId || !accessToken) {
    return res.status(200).json({
      items: [],
      configured: false,
      message: "Instagram auto-sync not configured.",
    });
  }

  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  const endpoint = `https://graph.instagram.com/${userId}/media?fields=${fields}&access_token=${encodeURIComponent(accessToken)}`;

  try {
    const payload = await fetchJson(endpoint);
    const items = (payload.data || [])
      .filter((item) => item.media_type === "IMAGE" || item.media_type === "CAROUSEL_ALBUM")
      .slice(0, 8)
      .map((item) => ({
        id: item.id,
        imageUrl: item.media_url || item.thumbnail_url || "",
        caption: item.caption || "Foto nga Instagram",
        permalink: item.permalink || "https://www.instagram.com/restaurantnekoder/",
      }))
      .filter((item) => Boolean(item.imageUrl));

    return res.status(200).json({ items, configured: true });
  } catch (error) {
    return res.status(502).json({
      items: [],
      configured: true,
      message: "Failed to fetch Instagram feed.",
    });
  }
});

app.get("/", (_req, res) => {
  res.redirect("/index.html/HOME.html");
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
