document.addEventListener("DOMContentLoaded", () => {

  const searchBtn = document.querySelector(".search-box button");
  const workersContainer = document.getElementById("workers");
  const jobsContainer = document.getElementById("apiJobs");
  
  // Search button
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      const inputs = document.querySelectorAll(".search-box input");
      if (!inputs[0].value || !inputs[1].value) {
        alert("Please enter service and location");
        return;
      }
      alert(`Searching for ${inputs[0].value} in ${inputs[1].value}`);
    });
  }

  // Random users (workers)
  if (workersContainer) {
    fetch("https://randomuser.me/api/?results=12")
      .then(res => res.json())
      .then(data => {
        workersContainer.innerHTML = "";
        data.results.forEach(user => {
          const card = document.createElement("div");
          card.className = "service-card";
          card.innerHTML = `
            <img src="${user.picture.large}" class="icon">
            <h3>${user.name.first} ${user.name.last}</h3>
            <span>Usta • ⭐ ${(Math.random() * 1 + 4).toFixed(1)}</span>
            <p>${user.location.city}</p>
          `;
          workersContainer.appendChild(card);
        });
        
      })
      .catch(err => console.error(err));
  }


})