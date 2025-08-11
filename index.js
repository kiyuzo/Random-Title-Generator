import express from "express";
import axios from "axios"
import ejs from "ejs";

const app = express();
const port = 3000;
const API_URL = "https://api.jikan.moe/v4/";

app.use(express.static("public"));

app.get("/", async (req, res) => {
    try {
      const result = await axios.get("https://api.jikan.moe/v4/random/anime");
      const animeData = result.data.data;
      res.render("index.ejs", {
        title: animeData.title,
        episodes: animeData.episodes,
        status: animeData.status,
        score: animeData.score,
        image: animeData.images.jpg.large_image_url,
        synopsis: animeData.synopsis || "No synopsis available",
        year: animeData.year || "Unknown",
        genres: animeData.genres || []
      });
    } catch (error) {
      console.log(error.response.data);
      res.status(500);
    }
  });


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });