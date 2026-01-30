const allP = document.querySelectorAll(".timeline p");
const dashboard = document.querySelector(".dashboard");

let filter = "daily";

let cachedData = [];

async function getDashboardData(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error status: ${response.status}`);
        }

        return response.json();
    } catch (error) {
        console.error("Fetch failed: ", error);

        throw error;
    }
}

async function init() {
    try {
        cachedData = await getDashboardData("./data.json");
        printDashboard();
    } catch (error) {
        console.error("Dashboard failed to load:", error);
    }
}

init();

function printDashboard() {
    dashboard.innerHTML = "";

    cachedData.forEach((d) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.classList.add(`${d.title.toLowerCase().split(" ").join("-")}`);

        const img = document.createElement("img");
        img.alt = `${d.title} icon`;
        img.src = `./images/icon-${d.title.toLowerCase().split(" ").join("-")}.svg`;
        img.width = "70";
        img.height = "70";

        const cardInfo = document.createElement("div");
        cardInfo.classList.add("card-info");

        const row = document.createElement("div");
        row.classList.add("row");

        const title = document.createElement("p");
        title.textContent = d.title;

        const ellipsis = document.createElement("img");
        ellipsis.alt = "ellipsis icon";
        ellipsis.src = "./images/icon-ellipsis.svg";
        ellipsis.width = "21";
        ellipsis.height = "5";

        row.append(title, ellipsis);

        const time = document.createElement("div");
        time.classList.add("time");

        const h1 = document.createElement("h1");
        const previous = document.createElement("p");

        const timeframe = d.timeframes[filter];

        h1.textContent = `${timeframe.current}hrs`;
        previous.textContent = `Last Day - ${timeframe.previous}hrs`;

        time.append(h1, previous);

        cardInfo.append(row, time);

        card.append(img, cardInfo);

        dashboard.appendChild(card);
    });
}

allP.forEach((p) => {
    p.addEventListener("click", (e) => {
        document.querySelector(".active")?.classList.remove("active");

        filter = e.target.textContent.toLowerCase();

        e.target.classList.add("active");

        printDashboard();
    });
});
