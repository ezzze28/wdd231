const viewsButton = document.getElementById("viewsButton");
const totalVisitorsContainer = document.getElementById(
  "totalVisitorsContainer",
);

viewsButton.addEventListener("click", function () {
  totalVisitorsContainer.classList.toggle("active");

  if (totalVisitorsContainer.classList.contains("active")) {
    viewsButton.innerHTML = '<i class="fas fa-eye"></i>';
    totalVisitorsContainer.style.display = "block";
    document.body.style.overflow = "hidden";
  } else {
    viewsButton.innerHTML = '<i class="fas fa-eye-slash"></i>';
    totalVisitorsContainer.style.display = "none";
    document.body.style.overflow = "";
  }
});

const totalVisitors = document.getElementById("totalVisitors");

const visitorsKey = localStorage.getItem("visitors");

if (!visitorsKey) {
  const initialData = {
    count: 0,
    lastVisit: new Date().getTime(),
  };
  localStorage.setItem("visitors", JSON.stringify(initialData));
  Toastify({
    text: "Welcome for the first time to our Chamber website!",
    className: "info",
    style: {
      background: "linear-gradient(to right, #00445a, #129ecc, #00445a)",
    },
  }).showToast();
} else {
  const visitorsData = JSON.parse(visitorsKey);
  const visitorsCount = visitorsData.count;
  const lastVisitTime = visitorsData.lastVisit;

  const currentDate = new Date();
  const lastVisitDate = new Date(lastVisitTime);
  const daysPassed = Math.floor(
    (currentDate - lastVisitDate) / (1000 * 60 * 60 * 24),
  );

  visitorsData.count += 1;
  visitorsData.lastVisit = currentDate.getTime();
  localStorage.setItem("visitors", JSON.stringify(visitorsData));

  if (visitorsCount === 0) {
    Toastify({
      text: "Welcome for the first time to our Chamber website!",
      className: "info",
      style: {
        background: "linear-gradient(to right, #00445a, #129ecc, #00445a)",
      },
    }).showToast();
  } else {
    if (daysPassed === 0) {
      Toastify({
        text: `Welcome back to our Chamber website! We're glad to see you again today.`,
        className: "info",
        style: {
          background: "linear-gradient(to right, #00445a, #129ecc, #00445a)",
        },
      }).showToast();
    } else if (!isNaN(daysPassed)) {
      Toastify({
        text: `Welcome back to our Chamber website! We're glad to see you again after ${daysPassed} days.`,
        className: "info",
        style: {
          background: "linear-gradient(to right, #00445a, #129ecc, #00445a)",
        },
      }).showToast();
    }
  }
}

const updatedVisitorsKey = localStorage.getItem("visitors");
const updatedVisitorsData = JSON.parse(updatedVisitorsKey);
const updatedVisitorsCount = updatedVisitorsData.count;

totalVisitors.textContent = updatedVisitorsCount;
