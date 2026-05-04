

// Setup: Initializing Data Structures (Building Arrays)
// Skill demonstrated: Building Arrays
// Pseudocode: We need an array to hold all the user's daily logs. We initialize an empty array.
let dailyLogs = [];

/* 
     NOTE: INTERACTIVE INPUT (READLINE) 
    ------------------------------------------------------------------
    In full application, the data below would NOT be hardcoded. 
    Instead, we would use the 'readline' module to prompt the user repeatedly 

    // The flow would be:
    // 1. Ask user: "Enter your mood score (1-5):" -> Awaits input '5'
    // 2. Ask user: "Enter your sleep score (1-5):" -> Awaits input '4'
    // 3. Once both inputs are received, we would execute:
    //    dailyLogs.push({ day: <currentDay>, score: 5, sleep: 4 });
    
    // For this assignment, we use the array push() method.
*/


// Simulating the logging of data over a week:
// Each element is an object, making the data structured.
dailyLogs.push({ day: 1, score: 5, sleep: 4 }); // Day 1: Good start
dailyLogs.push({ day: 2, score: 4, sleep: 3 }); // Day 2: Okay
dailyLogs.push({ day: 3, score: 5, sleep: 5 }); // Day 3: Great day!
dailyLogs.push({ day: 4, score: 2, sleep: 3 }); // Day 4: Low score
dailyLogs.push({ day: 5, score: 5, sleep: 5 }); // Day 5: Great day!

console.log("--- Simulation Start ---");
console.log("Initial daily logs set up in the array.");

// -----------------------------------------------------------------------
// Example 1: Calculating Overall Averages (Loops, Operations, Data Types)
// -----------------------------------------------------------------------


let totalScore = 0;
let countDays = dailyLogs.length;

// Skill demonstrated: Working With Loops (We must check every day's data)
// Pseudocode: We iterate through every single object stored in the dailyLogs array.
for (let i = 0; i < dailyLogs.length; i++) {
    // Skill demonstrated: Using Arrays (Accessing specific data by index)
    // We pull the  score from the current log entry.
    let currentscore = dailyLogs[i].score;

    // Skill demonstrated: Values, Data Types, and Operations (Calculating totalScore)
    totalScore = totalScore + currentscore;
}

// Skill demonstrated: Values, Data Types, and Operations (Performing the final division)
let average = totalScore / countDays;

// Testing Output
console.log(`\n[Analysis]: Total logs found: ${countDays} days.`);
console.log(`[Result]: Your average score score was ${average.toFixed(2)}/5.0`);




// -----------------------------------------------------------------------
// Example 2: Checking for rhythm (Control Structures, Loops, Using Arrays)
// -----------------------------------------------------------------------

let rhythmCounter = 0;
// Skill demonstrated: Working With Loops
// Pseudocode: We loop through the logs and check two things: 
// 1. If the current day is 'good'. 
// 2. If the previous day was also 'good'.
for (let i = 0; i < dailyLogs.length; i++) {
    let log = dailyLogs[i];

    // Skill demonstrated: Control Structures and Logic (Using 'if' to check the condition)
    if (log.score >= 4) {
        // If the current day is good, check if it's the first day, or if the previous day was also good.
        if (i === 0 || dailyLogs[i - 1].score >= 4) {
            rhythmCounter++; // Increment the rhythm
        } else {
            // If the previous day was bad, the rhythm breaks, and we start a new count.
            rhythmCounter = 1;
        }
    } else {
        // If the day is bad (score < 4), the rhythm ends.
        rhythmCounter = 0;
    }
}

// Skill demonstrated: Stringing Characters Together (Building the feedback message)
let feedbackMessage = `You have built a wonderful rhythm of ${rhythmCounter} consecutive good days! Keep it up!`;
console.log(`\n${feedbackMessage}`);


// -----------------------------------------------------------------------
// Example 3: Generating Personalized Feedback (Stringing Characters, Logic, Data Types)
// -----------------------------------------------------------------------

// We will look at the most recent log entry (the last element)
let lastLog = dailyLogs[dailyLogs.length - 1];
let currentStatus = "";

// Skill demonstrated: Control Structures and Logic (Checking if the score was 5)
if (lastLog.score === 5 && lastLog.sleep === 5) {
    currentStatus = "A Stellar Day! Your effort was perfect!";
} else if (lastLog.score < 3 || lastLog.sleep < 3) {
    currentStatus = "A challenging day. Remember, consistency is more important than perfection.";
} else {
    currentStatus = "Steady progress! Keep up the positive habits.";
}

// Skill demonstrated: Stringing Characters Together (Using template literals for clean, readable text)
let finalReport = `---  Daily Log Summary (${lastLog.day}) ---\n` +
    `Status: ${currentStatus}\n` +
    `Score: ${lastLog.score}/5\n` +
    `Sleep Score: ${lastLog.sleep}/5\n` +
    `Reminder: Progress takes time, but your dedication is clear!`;

console.log(`\n${finalReport}`);


