const daily = document.querySelector(".daily");
const weekly = document.querySelector(".weekly");
const monthly = document.querySelector(".monthly");
const allP = document.querySelectorAll(".timeline p");
const dashboard = document.querySelector(".dashboard");

let filter = "daily";

async function getDashboardData(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error status: ${response.status}`);
        }

        const data = await response.json();

        return data;
    } catch (error) {
        console.error("Fetch failed: ", error);

        throw error;
    }
}

async function printDashboard() {
    const data = await getDashboardData("./data.json");

    dashboard.innerHTML = "";

    data.forEach((d) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.classList.add(`${d.title.toLowerCase().split(" ").join("-")}`);

        const img = document.createElement("img");
        img.alt = `${d.title} icon`;
        img.src = `./images/icon-${d.title.toLowerCase().split(" ").join("-")}.svg`;
        img.width = "70";
        img.height = "70";

        const card_Info = document.createElement("div");
        card_Info.classList.add("card-info");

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

        if (filter === "daily") {
            h1.textContent = `${d.timeframes.daily.current}hrs`;

            previous.textContent = `Last Day - ${d.timeframes.daily.previous}hrs`;
        }

        if (filter === "weekly") {
            h1.textContent = `${d.timeframes.weekly.current}hrs`;

            previous.textContent = `Last Week - ${d.timeframes.weekly.previous}hrs`;
        }

        if (filter === "monthly") {
            h1.textContent = `${d.timeframes.monthly.current}hrs`;

            previous.textContent = `Last Month - ${d.timeframes.monthly.previous}hrs`;
        }

        time.append(h1, previous);

        card_Info.append(row, time);

        card.append(img, card_Info);

        dashboard.appendChild(card);
    });
}

printDashboard();

daily.addEventListener("click", () => {
    filter = "daily";

    allP.forEach((p) => {
        p.classList.remove("active");
    });

    daily.classList.add("active");

    printDashboard();
});

weekly.addEventListener("click", () => {
    filter = "weekly";

    allP.forEach((p) => {
        p.classList.remove("active");
    });

    weekly.classList.add("active");

    printDashboard();
});

monthly.addEventListener("click", () => {
    filter = "monthly";

    allP.forEach((p) => {
        p.classList.remove("active");
    });

    monthly.classList.add("active");

    printDashboard();
});
