import { useState } from "react";
import "./App.css";

export default function App() {

  const [habits, setHabits] = useState([
    { id: 1, name: "💧 Drink Water", done: false },
    { id: 2, name: "🏃 Exercise", done: false },
    { id: 3, name: "📚 Study", done: false },
    { id: 4, name: "🧘 Meditation", done: false },
    { id: 5, name: "📖 Reading", done: false },
    { id: 6, name: "😴 Sleep Early", done: false },
  ]);

  const [newHabit, setNewHabit] = useState("");

  const toggleHabit = (id) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, done: !h.done } : h
    ));
  };

  const addHabit = () => {
    if (newHabit.trim() === "") return;
    setHabits([...habits, { id: Date.now(), name: newHabit, done: false }]);
    setNewHabit("");
  };

  const resetAll = () => {
    setHabits(habits.map(h => ({ ...h, done: false })));
  };

  const completed = habits.filter(h => h.done).length;
  const percent = Math.round((completed / habits.length) * 100);

  return (
    <div className="app">
      <h1>Daily Habit Tracker</h1>

      <div className="progress-text">{percent}% Completed</div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>

      <div className="add-box">
        <input
          type="text"
          placeholder="Add new habit..."
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
        />
        <button onClick={addHabit}>Add</button>
      </div>

      <div className="habit-list">
        {habits.map(habit => (
          <div key={habit.id} className={`habit ${habit.done ? "done" : ""}`}>
            <input
              type="checkbox"
              checked={habit.done}
              onChange={() => toggleHabit(habit.id)}
            />
            <span>{habit.name}</span>
          </div>
        ))}
      </div>

      <button className="reset" onClick={resetAll}>Reset All</button>
    </div>
  );
}


