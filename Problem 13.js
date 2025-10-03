class FitnessTracker {
    constructor() {
    this.workouts = [];
    }

    addWorkout(type, duration, calories, date) {
    this.workouts.push({ type, duration, calories, date });
    }

    totalCalories() {
    return this.workouts.reduce((sum, w) => sum + w.calories, 0);
    }

    filterByType(type) {
    return this.workouts.filter(w => w.type === type);
    }

    longestWorkout() {
    return this.workouts.reduce((longest, w) =>
        w.duration > longest.duration ? w : longest
    );
    }

    groupByWeek() {
    const groups = {};
    this.workouts.forEach(w => {
        const week = this.#getISOWeek(new Date(w.date));
        if (!groups[week]) groups[week] = [];
        groups[week].push(w);
    });
    return groups;
    }

    #getISOWeek(date) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    }
    async fetchNewWorkouts() {
    return new Promise(resolve => {
        setTimeout(() => {
        const newWorkouts = [
            { type: "HIIT", duration: 20, calories: 280, date: "2025-10-01" },
            { type: "Running", duration: 50, calories: 480, date: "2025-10-02" }
        ];
        this.workouts.push(...newWorkouts);
        resolve(newWorkouts);
        }, 2000);
    });
    }
}

const tracker = new FitnessTracker();

tracker.addWorkout("Running", 30, 300, "2025-09-15");
tracker.addWorkout("Cycling", 45, 400, "2025-09-16");
tracker.addWorkout("Swimming", 60, 500, "2025-09-20");
tracker.addWorkout("Yoga", 40, 180, "2025-09-25");

console.log("Total Calories:", tracker.totalCalories());
console.log("Running Workouts:", tracker.filterByType("Running"));
console.log("Longest Workout:", tracker.longestWorkout());
console.log("Grouped by Week:", tracker.groupByWeek());

  // Simulate fetching data
tracker.fetchNewWorkouts().then(newData => {
    console.log("Fetched New Workouts:", newData);
    console.log("All Workouts After Fetch:", tracker.workouts);
});