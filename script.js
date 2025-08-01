// script.js

const apiKey = "7d3b6c2720ad60c479ac277fbc4da6ee";
const searchInput = document.getElementById("search");
const cityEl = document.getElementById("city");
const countryEl = document.getElementById("country");
const tempEl = document.getElementById("temperature");
const iconEl = document.getElementById("icon");
const descEl = document.getElementById("description");
const maxEl = document.getElementById("temp_max");
const minEl = document.getElementById("temp_min");
const windEl = document.getElementById("wind");
const humidityEl = document.getElementById("humidity");
const forecastCards = document.getElementById("forecast-cards");
const dateEl = document.getElementById("date");

function formatDate(date) {
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

dateEl.textContent = formatDate(new Date());

async function fetchWeather(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city},MA&appid=${apiKey}&units=metric&lang=fr`
  );
  const data = await response.json();

  cityEl.textContent = data.name;
  countryEl.textContent = "Maroc";
  tempEl.textContent = `${Math.round(data.main.temp)}°C`;
  iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  descEl.textContent = data.weather[0].description;
  maxEl.textContent = Math.round(data.main.temp_max);
  minEl.textContent = Math.round(data.main.temp_min);
  windEl.textContent = Math.round(data.wind.speed * 3.6); // m/s -> km/h
  humidityEl.textContent = data.main.humidity;
}

async function fetchForecast(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city},MA&appid=${apiKey}&units=metric&lang=fr`
  );
  const data = await response.json();

  const today = new Date().getDate();
  forecastCards.innerHTML = "";

  const dailyForecast = {};
  data.list.forEach(item => {
    const date = new Date(item.dt_txt);
    const day = date.getDate();

    if (!dailyForecast[day] && date.getHours() === 12) {
      dailyForecast[day] = item;
    }
  });

  Object.values(dailyForecast).forEach(day => {
    const date = new Date(day.dt_txt);
    const card = document.createElement("div");
    card.className = "forecast-card";
    
    // Format the date and time to match Figma design
    const dateStr = date.toLocaleDateString("en-US", { 
        weekday: "long", 
        day: "numeric", 
        month: "short", 
        year: "numeric" 
    });
    const timeStr = date.toLocaleTimeString("en-US", { 
        hour: "2-digit", 
        minute: "2-digit", 
        second: "2-digit",
        hour12: false
    });
    
    card.innerHTML = `
        <div class="card-header">${dateStr}, ${timeStr}</div>
        <div class="card-condition">${day.weather[0].description}</div>
        <div class="card-content">
            <div class="temperature-section">
                <div class="temp-item temp-high">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="#6366f1" viewBox="0 0 24 24">
                        <!--!Font Awesome Pro v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc.--><path d="M320 64C267 64 224 107 224 160L224 324.7C194.5 351 176 389.4 176 432C176 511.5 240.5 576 320 576C399.5 576 464 511.5 464 432C464 389.4 445.5 351 416 324.7L416 160C416 107 373 64 320 64zM384 432C384 467.3 355.3 496 320 496C284.7 496 256 467.3 256 432C256 405.1 272.5 382.1 296 372.7L296 160C296 146.7 306.7 136 320 136C333.3 136 344 146.7 344 160L344 372.7C367.5 382.2 384 405.2 384 432z"/>
                    </svg>
                    ${Math.round(day.main.temp_max)}°
                </div>
                <div class="temp-item temp-low">
                    <svg class="temp-icon" fill="#6366f1" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" stroke="#6366f1" stroke-width="2" fill="none"/>
                    </svg>
                    ${Math.round(day.main.temp_min)}°
                </div>
            </div>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="weather icon" class="weather-icon" />
        </div>
    `;
    forecastCards.appendChild(card);
  });
}

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = searchInput.value.trim();
    if (city) {
      fetchWeather(city);
      fetchForecast(city);
    }
  }
});

// Chargement initial avec Casablanca
fetchWeather("Casablanca");
fetchForecast("Casablanca");




  const gnewsApiKey = "6517cddb52efc26db6883201d156951b";

  async function fetchNews() {
    try {
      const response = await fetch(`https://gnews.io/api/v4/search?q=shopping&lang=fr&max=6&token=${gnewsApiKey}`);
      const data = await response.json();

      if (!data.articles || data.articles.length === 0) {
        document.getElementById("newsContainer").innerHTML = "<p style='color:red;'>Aucune actualité trouvée.</p>";
        return;
      }

      displayNews(data.articles);
    } catch (err) {
      console.error("Erreur lors du chargement des actualités :", err);
      document.getElementById("newsContainer").innerHTML = "<p>Erreur de connexion à l’API.</p>";
    }
  }

  function displayNews(articles) {
    const container = document.getElementById("newsContainer");
    container.innerHTML = "";

    articles.forEach(article => {
      const card = document.createElement("div");
      card.className = "news-card";
      card.innerHTML = `
        <img src="${article.image || 'https://via.placeholder.com/300x200'}" alt="News image">
        <div class="news-info">
          <p class="date">${new Date(article.publishedAt).toLocaleDateString('fr-FR')}</p>
          <p class="source">${article.source.name}</p>
          <p class="description">${article.title}</p>
          <a href="${article.url}" target="_blank" class="news-link">Voir l’article</a>
        </div>
      `;
      container.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", fetchNews);
