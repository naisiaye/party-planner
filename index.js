const state = {
  parties: [],
};

const getParties = async () => {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-FTB-CT-WEB-PT/Events/`
    );
    const retrievedParties = await response.json();
    state.parties = retrievedParties.data;
    console.log(state.parties);
  } catch (error) {
    console.log(error);
  }
};

const renderPartyNames = () => {
  const lis = state.parties.map((party) => {
    return `<li id="${party.id}"> 
            ${party.name}
            </li>`;
  });

  return `<ul>${lis.join("")}</ul>`;
};

async function fetchPartyDetails(id) {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-FTB-CT-WEB-PT/Events/${id}`
    );
    const details = await response.json();
    displayDetails(details.data);
  } catch (error) {
    console.log(error);
  }
}

function displayDetails(party) {
  const detailsSect = document.querySelector(".details");
  detailsSect.innerHTML = `
              <h3>${party.name} #${party.id} </h3>
              <p class="date">${party.date} </p>
              <p class="location">${party.location}</p>
              <p class="details">${party.description} </p>
  `;
}

function clearSelectedClass() {
  document.querySelectorAll("li").forEach((li) => (li.className = ""));
}

function renderContainer() {
  const container = document.createElement("div");
  container.className = "container";
  container.innerHTML = `
      <div class="party-list">
        <h2>Upcoming Parties</h2>
            ${renderPartyNames()}
        </div>

      <div class="party-details">
        <h2>Party Details</h2>
        <div class="details">Select a party to view details</div>
      </div>
        `;
  container.querySelectorAll("li").forEach((item) => {
    item.addEventListener("click", (event) => {
      clearSelectedClass();
      fetchPartyDetails(event.target.id);
      event.target.className = "selected";
    });
  });
  return container;
}

const init = async () => {
  await getParties();
  const app = document.querySelector("#app");
  const title = document.createElement("h1");
  title.innerText = "Party Planner";
  app.appendChild(title);
  app.appendChild(renderContainer());
};
init();
