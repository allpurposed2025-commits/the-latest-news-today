const NEWSAPI_KEY = ""; // Insert your NewsAPI.org key here
const COUNTRY = "us";

async function fetchNews(category = "", query = "") {
  const url = NEWSAPI_KEY
    ? `https://newsapi.org/v2/top-headlines?country=${COUNTRY}&category=${category}&q=${query}&apiKey=${NEWSAPI_KEY}`
    : "";
  let articles = [];
  if (url) {
    const res = await fetch(url);
    const data = await res.json();
    articles = data.articles || [];
  } else {
    // Demo fallback
    articles = [{
      title: "Demo Headline",
      description: "This is a sample news article. Insert your NewsAPI key for live news.",
      url: "#",
      urlToImage: "https://via.placeholder.com/400x200",
    }];
  }
  displayNews(articles);
}

function displayNews(articles) {
  const container = document.getElementById("news-container");
  container.innerHTML = "";
  articles.forEach(a => {
    const article = document.createElement("article");
    article.innerHTML = `
      <img src="${a.urlToImage || "https://via.placeholder.com/400x200"}" alt="">
      <h2>${a.title}</h2>
      <p>${a.description || ""}</p>
      <a href="${a.url}" target="_blank">Read more</a>
    `;
    container.appendChild(article);
  });
}

document.getElementById("category").addEventListener("change", e => {
  fetchNews(e.target.value, document.getElementById("search").value);
});

document.getElementById("search").addEventListener("input", e => {
  fetchNews(document.getElementById("category").value, e.target.value);
});

fetchNews();