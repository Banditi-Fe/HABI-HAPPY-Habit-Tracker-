const habits = loadHabits();
const list = document.getElementById("habit-list");
const form = document.getElementById("habit-form");
const nameInput = document.getElementById("habit-name");
const categoryInput = document.getElementById("habit-category");

function showHabits() {
  const days = getWeekDays();
  const weekLabel = document.getElementById("week-label");

  if (weekLabel) {
    weekLabel.textContent = "This week: " +
      days[0].label + " to " + days[6].label;
  }

  list.innerHTML = "";

  habits.forEach(function (habit, index) {
    const card = document.createElement("article");
    card.className = "habit";

    const details = document.createElement("div");
    const title = document.createElement("h2");
    const description = document.createElement("p");

    title.textContent = habit.name;
    description.textContent = habit.category + " - " +
      habit.completions.filter(function (date) {
        return days.some(function (day) {
          return day.key === date;
        });
      }).length + "/7 this week";

    details.append(title, description);

    const dayList = document.createElement("div");
    dayList.className = "days";

    days.forEach(function (day) {
      const label = document.createElement("label");
      const text = document.createElement("span");
      const checkbox = document.createElement("input");

      text.textContent = day.label;
      checkbox.type = "checkbox";
      checkbox.dataset.index = index;
      checkbox.dataset.date = day.key;
      checkbox.checked = habit.completions.includes(day.key);
      checkbox.disabled = day.future;

      label.append(text, checkbox);
      dayList.appendChild(label);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove";
    removeButton.dataset.index = index;
    removeButton.textContent = "Remove";

    card.append(details, dayList, removeButton);
    list.appendChild(card);
  });

  if (habits.length === 0) {
    list.textContent = "No habits yet. Add one above to get started.";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();

  if (name === "") {
    return;
  }

  habits.push({
    name: name,
    category: categoryInput.value,
    completions: []
  });

  saveHabits(habits);
  showHabits();
  form.reset();
});

list.addEventListener("change", function (event) {
  const checkbox = event.target;

  if (checkbox.type !== "checkbox") {
    return;
  }

  const habit = habits[Number(checkbox.dataset.index)];
  const date = checkbox.dataset.date;

  if (checkbox.checked && !habit.completions.includes(date)) {
    habit.completions.push(date);
  } else {
    habit.completions = habit.completions.filter(function (savedDate) {
      return savedDate !== date;
    });
  }

  saveHabits(habits);
  showHabits();
});

list.addEventListener("click", function (event) {
  if (!event.target.classList.contains("remove")) {
    return;
  }

  const index = Number(event.target.dataset.index);

  if (confirm("Remove this habit?")) {
    habits.splice(index, 1);
    saveHabits(habits);
    showHabits();
  }
});

showHabits();