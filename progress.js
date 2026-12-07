const habits = loadHabits();
const days = getWeekDays();
const today = dateKey(new Date());
const daysPassed = (new Date().getDay() + 6) % 7 + 1;

let totalThisWeek = 0;
let totalCompletions = 0;

habits.forEach(function (habit) {
  totalCompletions += habit.completions.length;

  habit.completions.forEach(function (date) {
    if (days.some(function (day) {
      return day.key === date && date <= today;
    })) {
      totalThisWeek++;
    }
  });
});

let completionRate = 0;
if (habits.length > 0) {
  completionRate = Math.round(
    totalThisWeek / (habits.length * daysPassed) * 100
  );
}

document.getElementById("completion-rate").textContent =
  completionRate + "%";
document.getElementById("day-streak").textContent = getStreak(habits);
document.getElementById("active-habits").textContent = habits.length;
document.getElementById("total-completions").textContent = totalCompletions;

const overview = document.getElementById("habit-overview");
const topHabitText = document.getElementById("top-habit-text");
let topName = "";
let topCount = 0;

habits.forEach(function (habit) {
  let count = 0;

  habit.completions.forEach(function (date) {
    if (days.some(function (day) {
      return day.key === date && date <= today;
    })) {
      count++;
    }
  });

  const row = document.createElement("div");
  row.className = "row";

  const label = document.createElement("label");
  label.textContent = habit.name + " (" + count + "/" + daysPassed + ")";

  const bar = document.createElement("progress");
  bar.max = daysPassed;
  bar.value = count;

  row.append(label, bar);
  overview.appendChild(row);

  if (count > topCount) {
    topCount = count;
    topName = habit.name;
  }
});

if (habits.length === 0) {
  topHabitText.textContent = "Add a habit to see your progress.";
} else if (topCount === 0) {
  topHabitText.textContent = "No habits completed yet this week.";
} else {
  topHabitText.textContent =
    topName + " is your top habit with " + topCount + " completed days.";
}

const streak = getStreak(habits);
const todayIsDone = habits.some(function (habit) {
  return habit.completions.includes(today);
});

if (streak === 0) {
  document.getElementById("streak-message").textContent =
    "Check off at least one habit today to start your streak.";
} else if (todayIsDone) {
  document.getElementById("streak-message").textContent =
    "Your streak is " + streak + " days. Keep it going tomorrow.";
} else {
  document.getElementById("streak-message").textContent =
    "Your streak is " + streak + " days. Check off a habit today to keep it going.";
}