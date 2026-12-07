function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function getWeekDays() {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));

  const days = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);

    days.push({
      key: dateKey(date),
      label: date.toLocaleDateString("en-US", { weekday: "short" }) +
        " " + date.getDate(),
      future: dateKey(date) > dateKey(today)
    });
  }

  return days;
}

function loadHabits() {
  let habits = JSON.parse(localStorage.getItem("habits"));

  if (!habits) {
    habits = [
      { name: "Workout", category: "Health", completions: [] },
      { name: "Read a book", category: "Study", completions: [] },
      { name: "Drink water", category: "Health", completions: [] }
    ];
  }

  return habits.map(function (habit) {
    return {
      name: habit.name,
      category: habit.category,
      completions: Array.isArray(habit.completions) ? habit.completions : []
    };
  });
}

function saveHabits(habits) {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function getStreak(habits) {
  let date = new Date();
  date.setHours(0, 0, 0, 0);

  const today = dateKey(date);
  const doneToday = habits.some(function (habit) {
    return habit.completions.includes(today);
  });

  if (!doneToday) {
    date.setDate(date.getDate() - 1);
  }

  let streak = 0;

  while (habits.some(function (habit) {
    return habit.completions.includes(dateKey(date));
  })) {
    streak++;
    date.setDate(date.getDate() - 1);
  }

  return streak;
}