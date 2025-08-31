const apiKey = "USE YOUR API KEY";
const container = document.getElementById("news-container");

async function fetchAndDisplay(query = "latest") {
  const gnewsUrl = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=12&token=${apiKey}`;
  const url = `https://api.allorigins.win/get?url=${encodeURIComponent(gnewsUrl)}`;

  try {
    container.innerHTML = "<p>Loading...</p>";
    let res = await fetch(url);
    let data = await res.json();

    let parsed = JSON.parse(data.contents);

    if (!parsed.articles || parsed.articles.length === 0) {
      container.innerHTML = "<p>😢 No news found.</p>";
      return;
    }

    displayNews(parsed.articles);
  } catch (error) {
    container.innerHTML = "<p>Error fetching news.</p>";
    console.error("Error:", error);
  }
}


function displayNews(articles) {
  container.innerHTML = "";
  articles.forEach(article => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${article.image || 'https://via.placeholder.com/300x180'}" alt="news image">
      <h3>${article.title}</h3>
      <p>${article.description || "No description available."}</p>
      </br>
      <a href="${article.url}" target="_blank" id="rmore">Read More</a>
    `;
    container.appendChild(card);
  });
}

document.getElementById("search-btn").addEventListener("click", () => {
  const query = document.getElementById("search-box").value.trim();
  if (query) fetchAndDisplay(query);
});

document.querySelectorAll(".category").forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;

    
    let query = category;
    if (category === "general") query = "top stories";
    if (category === "bollywood") query = "Bollywood";
    if (category === "weather") query = "Weather";

    fetchAndDisplay(query);
  });
});


fetchAndDisplay();
