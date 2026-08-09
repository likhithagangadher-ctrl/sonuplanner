// ================================
// STUDY PLANNER DASHBOARD
// ================================

// -------- Exam Countdown --------

// Change this to your actual exam date
const examDate = new Date("March 1, 2027");

const today = new Date();

const difference = examDate - today;

const daysLeft = Math.ceil(
difference / (1000 * 60 * 60 * 24)
);

document.getElementById("days").innerHTML = daysLeft;


// -------- Quotes --------

const quotes = [

"Small progress is still progress.",

"Discipline beats motivation.",

"Dream big. Start small. Stay consistent.",

"One chapter today is one less tomorrow.",

"Your future self will thank you.",

"Success comes from daily habits.",

"Push yourself because no one else will.",

"Every expert was once a beginner.",

"Don't stop until you're proud.",

"Consistency creates confidence."

];

const randomQuote =
quotes[Math.floor(Math.random()*quotes.length)];

document.getElementById("quote").innerHTML = randomQuote;


// -------- Calendar --------

const calendarDays =
document.querySelectorAll(".days div");

const currentDate = new Date().getDate();

calendarDays.forEach(day=>{

if(Number(day.innerHTML)===currentDate){

day.style.background="#8d5cff";

day.style.fontWeight="700";

day.style.boxShadow="0 0 20px #8d5cff";

}

});


// -------- Streak --------

let streak =
localStorage.getItem("streak");

if(streak===null){

streak=0;

localStorage.setItem("streak",0);

}

document.querySelectorAll(".card h1")[1].innerHTML=streak;


// -------- Yesterday Hours --------

let yesterdayHours =
localStorage.getItem("hours");

if(yesterdayHours===null){

yesterdayHours="0";

}

document.querySelectorAll(".card h1")[2].innerHTML=
yesterdayHours+" hrs";


// -------- Greeting --------

const hour =
new Date().getHours();

let greeting="";

if(hour<12){

greeting="Good Morning ☀️";

}

else if(hour<18){

greeting="Good Afternoon 🌤";

}

else{

greeting="Good Evening 🌙";

}

document.querySelector("header h1").innerHTML=
greeting+", Likhitha";


// -------- Sidebar Animation --------

const menu =
document.querySelectorAll(".sidebar li");

menu.forEach(item=>{

item.addEventListener("click",()=>{

menu.forEach(i=>i.classList.remove("active"));

item.classList.add("active");

});

});


// -------- Card Hover Animation --------

const cards=
document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.02)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


// -------- Welcome Message --------

console.log("Study Planner Loaded Successfully!");

/* ===========================
   GOALS PAGE
=========================== */

function saveGoals() {

    const goals = {

        targetHours: document.getElementById("targetHours")?.value || "",

        targetQuestions: document.getElementById("targetQuestions")?.value || "",

        physics: document.getElementById("physics")?.checked || false,
        physicsTopic: document.getElementById("physicsTopic")?.value || "",

        chemistry: document.getElementById("chemistry")?.checked || false,
        chemistryTopic: document.getElementById("chemistryTopic")?.value || "",

        maths: document.getElementById("maths")?.checked || false,
        mathsTopic: document.getElementById("mathsTopic")?.value || "",

        cs: document.getElementById("cs")?.checked || false,
        csTopic: document.getElementById("csTopic")?.value || "",

        english: document.getElementById("english")?.checked || false,
        englishTopic: document.getElementById("englishTopic")?.value || "",

        kannada: document.getElementById("kannada")?.checked || false,
        kannadaTopic: document.getElementById("kannadaTopic")?.value || ""

    };

    localStorage.setItem("studyGoals", JSON.stringify(goals));

    alert("✅ Goals Saved Successfully!");
}

/* Automatically load saved goals */

window.addEventListener("load", function () {

    const saved = JSON.parse(localStorage.getItem("studyGoals"));

    if (!saved) return;

    document.getElementById("targetHours").value = saved.targetHours || "";
    document.getElementById("targetQuestions").value = saved.targetQuestions || "";

    document.getElementById("physics").checked = saved.physics;
    document.getElementById("physicsTopic").value = saved.physicsTopic || "";

    document.getElementById("chemistry").checked = saved.chemistry;
    document.getElementById("chemistryTopic").value = saved.chemistryTopic || "";

    document.getElementById("maths").checked = saved.maths;
    document.getElementById("mathsTopic").value = saved.mathsTopic || "";

    document.getElementById("cs").checked = saved.cs;
    document.getElementById("csTopic").value = saved.csTopic || "";

    document.getElementById("english").checked = saved.english;
    document.getElementById("englishTopic").value = saved.englishTopic || "";

    document.getElementById("kannada").checked = saved.kannada;
    document.getElementById("kannadaTopic").value = saved.kannadaTopic || "";

});
/* ===========================
   STUDY LOG PAGE
=========================== */

function loadStudySubjects(){

    const container =
        document.getElementById("studySubjects");

    if(!container) return;

    const saved =
        JSON.parse(localStorage.getItem("studyGoals"));

    if(!saved){

        container.innerHTML = `
            <div class="card">
                <h2>No goals found yet.</h2>
                <p class="subtitle">
                    Go to Today's Goals and select your subjects first.
                </p>
            </div>
        `;

        return;
    }

    const subjects = [

        {
            name:"Physics",
            checked:saved.physics,
            topic:saved.physicsTopic
        },

        {
            name:"Chemistry",
            checked:saved.chemistry,
            topic:saved.chemistryTopic
        },

        {
            name:"Mathematics",
            checked:saved.maths,
            topic:saved.mathsTopic
        },

        {
            name:"Computer Science",
            checked:saved.cs,
            topic:saved.csTopic
        },

        {
            name:"English",
            checked:saved.english,
            topic:saved.englishTopic
        },

        {
            name:"Kannada",
            checked:saved.kannada,
            topic:saved.kannadaTopic
        }

    ];


    const selectedSubjects =
        subjects.filter(subject => subject.checked);


    if(selectedSubjects.length === 0){

        container.innerHTML = `
            <div class="card">
                <h2>No subjects selected.</h2>
                <p class="subtitle">
                    Go back to Today's Goals and select the subjects you plan to study.
                </p>
            </div>
        `;

        return;

    }


    const savedLog =
        JSON.parse(localStorage.getItem("studyLog")) || {};


    container.innerHTML = "";


    selectedSubjects.forEach(subject => {

        const completed =
            savedLog[subject.name] === true;


        const card =
            document.createElement("div");

        card.className =
            "study-card" +
            (completed ? " completed" : "");


        card.innerHTML = `

            <h2>
                ${getSubjectEmoji(subject.name)}
                ${subject.name}
            </h2>

            <p class="study-topic">
                📖 ${subject.topic || "Topic not entered"}
            </p>

            <div class="status-buttons">

                <button
                    class="status-btn not-completed-btn
                    ${!completed ? "selected" : ""}"
                    onclick="setSubjectStatus('${subject.name}', false)"
                >
                    ⭕ Not Completed
                </button>

                <button
                    class="status-btn completed-btn
                    ${completed ? "selected" : ""}"
                    onclick="setSubjectStatus('${subject.name}', true)"
                >
                    ✅ Completed
                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


/* Subject emoji */

function getSubjectEmoji(subject){

    const emojis = {

        "Physics":"📘",

        "Chemistry":"🧪",

        "Mathematics":"📐",

        "Computer Science":"💻",

        "English":"📖",

        "Kannada":"📚"

    };

    return emojis[subject] || "📚";

}


/* Mark subject completed / not completed */

function setSubjectStatus(subject, completed){

    const savedLog =
        JSON.parse(localStorage.getItem("studyLog")) || {};

    savedLog[subject] = completed;

    localStorage.setItem(
        "studyLog",
        JSON.stringify(savedLog)
    );

    loadStudySubjects();

}


/* Save Study Log */

function saveStudyLog(){

    const savedLog =
        JSON.parse(localStorage.getItem("studyLog")) || {};

    localStorage.setItem(
        "studyLog",
        JSON.stringify(savedLog)
    );


    const message =
        document.getElementById("studyMessage");

    if(message){

        message.innerHTML =
            "✅ Study Log Saved Successfully!";

        setTimeout(() => {

            message.innerHTML = "";

        },2000);

    }

}


/* Load subjects when Study Log opens */

window.addEventListener("load", function(){

    loadStudySubjects();

});

/* ===========================
   DAILY PROGRESS PAGE
=========================== */

function getCurrentTime(){

    const now = new Date();

    return now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}


function startStudying(){

    const now = new Date();

    localStorage.setItem(
        "studyStartTime",
        now.toISOString()
    );

    const display =
        document.getElementById("loginDisplay");

    if(display){

        display.textContent =
            getCurrentTime();

    }

    const button =
        document.getElementById("startButton");

    if(button){

        button.textContent =
            "🟢 Studying...";

    }

}


function finishStudying(){

    const startTime =
        localStorage.getItem("studyStartTime");

    if(!startTime){

        alert("Please click Start Studying first.");

        return;

    }

    const start =
        new Date(startTime);

    const end =
        new Date();

    localStorage.setItem(
        "studyEndTime",
        end.toISOString()
    );


    const display =
        document.getElementById("logoutDisplay");

    if(display){

        display.textContent =
            getCurrentTime();

    }


    calculateStudyDuration();


    const button =
        document.getElementById("finishButton");

    if(button){

        button.textContent =
            "🔴 Study Finished";

    }

}


function calculateStudyDuration(){

    const startTime =
        localStorage.getItem("studyStartTime");

    const endTime =
        localStorage.getItem("studyEndTime");

    if(!startTime || !endTime) return;


    const start =
        new Date(startTime);

    const end =
        new Date(endTime);


    let difference =
        end - start;


    if(difference < 0){

        difference = 0;

    }


    const totalMinutes =
        Math.floor(difference / 60000);


    const hours =
        Math.floor(totalMinutes / 60);


    const minutes =
        totalMinutes % 60;


    const duration =
        document.getElementById("studyDuration");


    if(duration){

        duration.textContent =
            `${hours} hours ${minutes} minutes`;

    }

}


function saveDailyProgress(){

    const target =
        document.querySelector(
            'input[name="targetReached"]:checked'
        );


    const questions =
        document.getElementById(
            "questionsSolved"
        );


    const progress = {

        loginTime:
            localStorage.getItem("studyStartTime") || "",

        logoutTime:
            localStorage.getItem("studyEndTime") || "",

        targetReached:
            target ? target.value : "",

        questionsSolved:
            questions ? questions.value : ""

    };


    localStorage.setItem(
        "dailyProgress",
        JSON.stringify(progress)
    );


    const message =
        document.getElementById(
            "progressMessage"
        );


    if(message){

        message.textContent =
            "✅ Daily Progress Saved!";

        setTimeout(() => {

            message.textContent = "";

        },2000);

    }

}


function loadDailyProgress(){

    const saved =
        JSON.parse(
            localStorage.getItem("dailyProgress")
        );


    if(!saved) return;


    const target =
        document.querySelector(
            `input[name="targetReached"][value="${saved.targetReached}"]`
        );


    if(target){

        target.checked = true;

    }


    const questions =
        document.getElementById(
            "questionsSolved"
        );


    if(questions){

        questions.value =
            saved.questionsSolved || "";

    }


    const startTime =
        localStorage.getItem(
            "studyStartTime"
        );


    const endTime =
        localStorage.getItem(
            "studyEndTime"
        );


    if(startTime){

        const display =
            document.getElementById(
                "loginDisplay"
            );

        if(display){

            display.textContent =
                new Date(startTime)
                .toLocaleTimeString([], {
                    hour:"2-digit",
                    minute:"2-digit"
                });

        }

    }


    if(endTime){

        const display =
            document.getElementById(
                "logoutDisplay"
            );

        if(display){

            display.textContent =
                new Date(endTime)
                .toLocaleTimeString([], {
                    hour:"2-digit",
                    minute:"2-digit"
                });

        }

        calculateStudyDuration();

    }

}


window.addEventListener(
    "load",
    loadDailyProgress
);
/* ===========================
   QUESTION TARGET CHECK
=========================== */

function checkQuestionTarget(){

    const questionsInput =
        document.getElementById("questionsSolved");

    const result =
        document.getElementById("questionTargetResult");

    if(!questionsInput || !result) return;


    const questionsSolved =
        Number(questionsInput.value);


    const goals =
        JSON.parse(
            localStorage.getItem("studyGoals")
        );


    if(!goals){

        result.style.display = "block";

        result.textContent =
            "⚠️ Set your target questions in Today's Goals first.";

        return;

    }


    const targetQuestions =
        Number(goals.targetQuestions);


    if(
        questionsInput.value === "" ||
        targetQuestions <= 0
    ){

        result.style.display = "none";

        return;

    }


    result.style.display = "block";


    if(questionsSolved >= targetQuestions){

        result.innerHTML =
            `✅ Target Reached!<br>
             You solved ${questionsSolved} / ${targetQuestions} questions.`;

    }else{

        const remaining =
            targetQuestions - questionsSolved;

        result.innerHTML =
            `❌ Target Not Reached<br>
             You solved ${questionsSolved} / ${targetQuestions}.<br>
             ${remaining} more to reach your target.`;

    }

}
/* ===========================
   DAILY SUMMARY PAGE
=========================== */

let selectedDifficulty = "";


/* Set difficulty */

function setDifficulty(level){

    selectedDifficulty = level;

    localStorage.setItem(
        "difficulty",
        level
    );


    const result =
        document.getElementById(
            "difficultyResult"
        );

    if(result){

        result.textContent =
            `Today's difficulty: ${level}`;

    }


    document
        .querySelectorAll(".difficulty-btn")
        .forEach(button => {

            button.classList.remove(
                "selected"
            );

            if(
                button.textContent
                .includes(level)
            ){

                button.classList.add(
                    "selected"
                );

            }

        });

}
/* SAVE DAILY HISTORY FOR MONTHLY REPORT */

const historyDate = new Date()
    .toISOString()
    .split("T")[0];

let studyHistory = JSON.parse(
    localStorage.getItem("studyHistory") || "[]"
);

/* Get today's planner data */
const plannerData = JSON.parse(
    localStorage.getItem("studyPlannerData") || "{}"
);

/* Create today's record */
const todayRecord = {
    date: historyDate,

    studyTime:
        plannerData.studyTime ||
        localStorage.getItem("totalStudyTime") ||
        "0",

    loginTime:
        plannerData.loginTime ||
        localStorage.getItem("loginTime") ||
        "",

    logoutTime:
        plannerData.logoutTime ||
        localStorage.getItem("logoutTime") ||
        "",

    questions:
        plannerData.questions ||
        plannerData.questionsSolved ||
        localStorage.getItem("questionsSolved") ||
        0,

    physics: plannerData.physics || {},
    chemistry: plannerData.chemistry || {},
    mathematics: plannerData.mathematics || {},
    computer: plannerData.computer || {},
    english: plannerData.english || {},
    kannada: plannerData.kannada || {},

    summary: summary
};

/* Replace today's record if it already exists */
const existingIndex = studyHistory.findIndex(
    day => day.date === historyDate
);

if (existingIndex >= 0) {
    studyHistory[existingIndex] = todayRecord;
} else {
    studyHistory.push(todayRecord);
}

/* Save complete history */
localStorage.setItem(
    "studyHistory",
    JSON.stringify(studyHistory)
);


/* Calculate study duration */

function getSavedStudyDuration(){

    const start =
        localStorage.getItem(
            "studyStartTime"
        );

    const end =
        localStorage.getItem(
            "studyEndTime"
        );


    if(!start || !end){

        return "0 hours 0 minutes";

    }


    const difference =
        new Date(end) -
        new Date(start);


    if(difference <= 0){

        return "0 hours 0 minutes";

    }


    const totalMinutes =
        Math.floor(
            difference / 60000
        );


    const hours =
        Math.floor(
            totalMinutes / 60
        );


    const minutes =
        totalMinutes % 60;


    return `${hours} hours ${minutes} minutes`;

}


/* Count completed subjects */

function getCompletedSubjects(){

    const studyLog =
        JSON.parse(
            localStorage.getItem(
                "studyLog"
            )
        ) || {};


    return Object.values(
        studyLog
    ).filter(
        value => value === true
    ).length;

}


/* Check question target */

function getQuestionTargetResult(){

    const goals =
        JSON.parse(
            localStorage.getItem(
                "studyGoals"
            )
        ) || {};


    const progress =
        JSON.parse(
            localStorage.getItem(
                "dailyProgress"
            )
        ) || {};


    const target =
        Number(
            goals.targetQuestions
        );


    const solved =
        Number(
            progress.questionsSolved
        );


    if(
        !target ||
        !progress.questionsSolved
    ){

        return "Not checked";

    }


    if(solved >= target){

        return "✅ Reached";

    }


    return "❌ Not Reached";

}


/* Load summary */

function loadDailySummary(){

    const studyTime =
        document.getElementById(
            "summaryStudyTime"
        );


    if(studyTime){

        studyTime.textContent =
            getSavedStudyDuration();

    }


    const progress =
        JSON.parse(
            localStorage.getItem(
                "dailyProgress"
            )
        ) || {};


    const questions =
        document.getElementById(
            "summaryQuestions"
        );


    if(questions){

        questions.textContent =
            progress.questionsSolved || "0";

    }


    const target =
        document.getElementById(
            "summaryTarget"
        );


    if(target){

        target.textContent =
            getQuestionTargetResult();

    }


    const subjects =
        document.getElementById(
            "summarySubjects"
        );


    if(subjects){

        subjects.textContent =
            getCompletedSubjects();

    }


    /* Load difficulty */

    const savedDifficulty =
        localStorage.getItem(
            "difficulty"
        );


    if(savedDifficulty){

        setDifficulty(
            savedDifficulty
        );

    }


    /* Load diary */

    const savedSummary =
        JSON.parse(
            localStorage.getItem(
                "dailySummary"
            )
        );


    if(
        savedSummary &&
        document.getElementById(
            "dailyDiary"
        )
    ){

        document.getElementById(
            "dailyDiary"
        ).value =
            savedSummary.diary || "";

    }


    updateStreakDisplay();

}


/* Save summary */

function saveDailySummary(){

    const diary =
        document.getElementById(
            "dailyDiary"
        );


    const summary = {

        diary:
            diary
            ? diary.value
            : "",

        difficulty:
            localStorage.getItem(
                "difficulty"
            ) || ""

    };


    localStorage.setItem(
        "dailySummary",
        JSON.stringify(summary)
    );


    /* Mark today as studied */

    const today =
        new Date()
        .toISOString()
        .split("T")[0];


    localStorage.setItem(
        "lastStudyDate",
        today
    );


    updateStreak();


    const message =
        document.getElementById(
            "summaryMessage"
        );


    if(message){

        message.textContent =
            "✅ Today's Summary Saved!";

        setTimeout(() => {

            message.textContent = "";

        },2000);

    }

}


/* Study streak */

function updateStreak(){

    let streak =
        Number(
            localStorage.getItem(
                "studyStreak"
            )
        ) || 0;


    const lastDate =
        localStorage.getItem(
            "lastStudyDate"
        );


    const today =
        new Date()
        .toISOString()
        .split("T")[0];


    if(lastDate === today){

        return;

    }


    if(lastDate){

        const previous =
            new Date(lastDate);

        const current =
            new Date(today);


        const difference =
            Math.floor(
                (
                    current -
                    previous
                ) /
                (1000 * 60 * 60 * 24)
            );


        if(difference === 1){

            streak++;

        }else if(difference > 1){

            streak = 1;

        }

    }else{

        streak = 1;

    }


    localStorage.setItem(
        "studyStreak",
        streak
    );

    localStorage.setItem(
        "lastStudyDate",
        today
    );

}


/* Display streak */

function updateStreakDisplay(){

    const display =
        document.getElementById(
            "streakDisplay"
        );


    if(!display) return;


    const streak =
        Number(
            localStorage.getItem(
                "studyStreak"
            )
        ) || 0;


    display.textContent =
        `${streak} day${streak === 1 ? "" : "s"}`;

}


window.addEventListener(
    "load",
    loadDailySummary
);
/* ===========================
   MONTHLY REPORT PAGE
=========================== */

function loadMonthlyReport(){

    const monthName =
        document.getElementById("monthName");

    if(!monthName) return;


    const today = new Date();

    const month =
        today.toLocaleString(
            "default",
            {month:"long"}
        );

    const year =
        today.getFullYear();


    monthName.textContent =
        `${month} ${year} • Your monthly progress`;


    /* -------------------------
       CURRENT STREAK
    ------------------------- */

    const streak =
        Number(
            localStorage.getItem(
                "studyStreak"
            )
        ) || 0;


    const streakDisplay =
        document.getElementById(
            "monthlyStreak"
        );


    if(streakDisplay){

        streakDisplay.textContent =
            `${streak} day${streak === 1 ? "" : "s"}`;

    }


    /* -------------------------
       DAYS STUDIED
    ------------------------- */

    /*
       For now, the planner counts
       the days that have been saved
       in the study history.
    */

    const history =
        JSON.parse(
            localStorage.getItem(
                "studyHistory"
            )
        ) || [];


    const monthlyDays =
        document.getElementById(
            "monthlyDays"
        );


    if(monthlyDays){

        monthlyDays.textContent =
            history.length;

    }


    /* -------------------------
       TOTAL QUESTIONS
    ------------------------- */

    let totalQuestions = 0;

    history.forEach(day => {

        totalQuestions +=
            Number(
                day.questionsSolved
            ) || 0;

    });


    const monthlyQuestions =
        document.getElementById(
            "monthlyQuestions"
        );


    if(monthlyQuestions){

        monthlyQuestions.textContent =
            totalQuestions;

    }


    /* -------------------------
       TOTAL STUDY HOURS
    ------------------------- */

    let totalMinutes = 0;


    history.forEach(day => {

        totalMinutes +=
            Number(
                day.studyMinutes
            ) || 0;

    });


    const totalHours =
        Math.floor(
            totalMinutes / 60
        );


    const remainingMinutes =
        totalMinutes % 60;


    const monthlyHours =
        document.getElementById(
            "monthlyHours"
        );


    if(monthlyHours){

        monthlyHours.textContent =
            `${totalHours}h ${remainingMinutes}m`;

    }


    /* -------------------------
       TARGET PERFORMANCE
    ------------------------- */

    let reached = 0;

    let missed = 0;


    history.forEach(day => {

        if(day.targetReached === "yes"){

            reached++;

        }

        if(day.targetReached === "no"){

            missed++;

        }

    });


    const totalTargets =
        reached + missed;


    const successRate =
        totalTargets > 0
        ? Math.round(
            (reached / totalTargets) * 100
        )
        : 0;


    document.getElementById(
        "targetsReached"
    ).textContent = reached;


    document.getElementById(
        "targetsMissed"
    ).textContent = missed;


    document.getElementById(
        "successRate"
    ).textContent =
        `${successRate}%`;


    /* -------------------------
       SUBJECTS
    ------------------------- */

    const subjectCounts = {};


    history.forEach(day => {

        if(!day.subjects) return;


        day.subjects.forEach(subject => {

            subjectCounts[subject] =
                (subjectCounts[subject] || 0) + 1;

        });

    });


    const subjectContainer =
        document.getElementById(
            "monthlySubjects"
        );


    if(
        Object.keys(subjectCounts).length === 0
    ){

        subjectContainer.textContent =
            "No study data yet.";

    }else{

        subjectContainer.innerHTML = "";


        Object.entries(subjectCounts)
        .forEach(([subject,count]) => {

            const row =
                document.createElement("div");

            row.className =
                "monthly-subject";


            row.innerHTML = `
                <strong>
                    ${getSubjectEmoji(subject)}
                    ${subject}
                </strong>

                <span>
                    ${count} day${count === 1 ? "" : "s"}
                </span>
            `;


            subjectContainer.appendChild(row);

        });

    }


    /* -------------------------
       ACHIEVEMENT
    ------------------------- */

    const achievement =
        document.getElementById(
            "monthlyAchievement"
        );

    const achievementMessage =
        document.getElementById(
            "achievementMessage"
        );


    if(history.length === 0){

        achievement.textContent =
            "🌱 Start Your Month";

        achievementMessage.textContent =
            "Your first study session is waiting!";

    }

    else if(
        history.length >= 25 &&
        successRate >= 80
    ){

        achievement.textContent =
            "🏆 Outstanding Month!";

        achievementMessage.textContent =
            "You showed incredible consistency this month.";

    }

    else if(
        history.length >= 15
    ){

        achievement.textContent =
            "🥇 Great Month!";

        achievementMessage.textContent =
            "Your consistency is really paying off.";

    }

    else if(
        history.length >= 7
    ){

        achievement.textContent =
            "🥈 Good Progress!";

        achievementMessage.textContent =
            "Keep building that consistency.";

    }

    else{

        achievement.textContent =
            "🌱 Keep Growing!";

        achievementMessage.textContent =
            "Every study day is progress.";

    }


    /* -------------------------
       MONTHLY NOTE
    ------------------------- */

    const note =
        document.getElementById(
            "monthlyNote"
        );


    if(successRate >= 80){

        note.textContent =
            "You proved that consistency works. Be proud of the effort you put in this month.";

    }

    else if(history.length >= 10){

        note.textContent =
            "You showed up many times this month. Keep improving one day at a time.";

    }

    else{

        note.textContent =
            "Don't worry about the number. Start again tomorrow and keep building your consistency.";

    }

}


window.addEventListener(
    "load",
    loadMonthlyReport
);
/* ===========================
   AUTOMATIC SIDEBAR ACTIVE PAGE
=========================== */

function setActiveSidebar(){

    const currentPage =
        window.location.pathname
        .split("/")
        .pop();

    const sidebarLinks =
        document.querySelectorAll(
            ".sidebar a"
        );


    sidebarLinks.forEach(link => {

        const linkPage =
            link.getAttribute("href");


        if(linkPage === currentPage){

            link.classList.add("active");

        }else{

            link.classList.remove("active");

        }

    });

}


window.addEventListener(
    "load",
    setActiveSidebar
);
/* =========================
   DAILY PROGRESS
========================= */

function loadDailyProgress() {

    const message = document.getElementById("progressMessage");

    if (!message) return;

    const savedData = JSON.parse(
        localStorage.getItem("studyPlannerData")
    );

    if (!savedData) {
        message.innerHTML = `
            <div class="progress-card">
                <h2>📊 Today's Progress</h2>
                <p>No study data has been saved yet.</p>
                <p>Complete your goals first, then come back here.</p>
            </div>
        `;
        return;
    }

    /* TARGET */
    let targetResult = savedData.targetReached === true
        ? "🎉 Target Reached"
        : "⏳ Target Not Reached";

    /* QUESTIONS */
    let questionTarget = Number(savedData.questionTarget || 0);
    let questionsSolved = Number(savedData.questionsSolved || 0);

    let questionResult = "";

    if (questionTarget > 0) {
        if (questionsSolved >= questionTarget) {
            questionResult = "🎯 Question Target Reached";
        } else {
            questionResult = "📚 Question Target Not Reached";
        }
    } else {
        questionResult = "No question target entered";
    }

    /* SUBJECTS */
    const subjects = [
        savedData.physics,
        savedData.chemistry,
        savedData.maths,
        savedData.computer,
        savedData.english,
        savedData.kannada
    ];

    const completedSubjects = subjects.filter(
        subject => subject && subject.completed === true
    ).length;

    const totalSubjects = subjects.filter(
        subject => subject !== undefined
    ).length;

    let subjectPercentage = totalSubjects > 0
        ? Math.round((completedSubjects / totalSubjects) * 100)
        : 0;

    message.innerHTML = `
        <div class="progress-card">

            <h2>📊 Today's Progress</h2>

            <div class="progress-item">
                <span>🎯 Study Target</span>
                <strong>${targetResult}</strong>
            </div>

            <div class="progress-item">
                <span>❓ Questions</span>
                <strong>${questionsSolved} / ${questionTarget}</strong>
                <small>${questionResult}</small>
            </div>

            <div class="progress-item">
                <span>📚 Subjects Completed</span>
                <strong>${completedSubjects} / ${totalSubjects}</strong>
            </div>

            <div class="progress-percentage">
                <h3>Overall Subject Progress</h3>

                <div class="progress-bar">
                    <div class="progress-fill"
                         style="width:${subjectPercentage}%">
                    </div>
                </div>

                <p>${subjectPercentage}% completed</p>
            </div>

        </div>
    `;
}


/* Automatically load the progress */
document.addEventListener("DOMContentLoaded", function () {
    loadDailyProgress();
});
/* =========================================================
   SONUPLANNER - MOBILE MENU + GREETING + COUNTDOWN + HISTORY
   ========================================================= */

/* ---------- GREETING ---------- */

function updateGreeting() {
    const hour = new Date().getHours();

    let greeting = "";

    if (hour >= 5 && hour < 12) {
        greeting = "Good Morning";
    } 
    else if (hour >= 12 && hour < 18) {
        greeting = "Good Afternoon";
    } 
    else if (hour >= 18 && hour < 21) {
        greeting = "Good Evening";
    } 
    else {
        greeting = "Good Night";
    }

    // Find the main greeting heading
    const headings = document.querySelectorAll("h1, h2");

    headings.forEach(function (heading) {
        if (
            heading.textContent.includes("Good Morning") ||
            heading.textContent.includes("Good Afternoon") ||
            heading.textContent.includes("Good Evening") ||
            heading.textContent.includes("Good Night")
        ) {
            const name = localStorage.getItem("plannerName") || "Likhitha";
            heading.innerHTML = `${greeting} 🌙,<br>${name}`;
        }
    });
}


/* ---------- EXAM COUNTDOWN ---------- */

function updateExamCountdown() {

    // FEBRUARY 1, 2027
    const examDate = new Date("2027-02-01T00:00:00");

    const today = new Date();

    // Remove time from today's date
    const todayOnly = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const difference = examDate - todayOnly;

    let days = Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );

    if (days < 0) {
        days = 0;
    }

    // Find element showing the countdown
    const allElements = document.querySelectorAll("*");

    allElements.forEach(function (element) {

        if (
            element.children.length === 0 &&
            element.textContent.trim() === "204"
        ) {
            element.textContent = days;
        }

    });
}


/* =========================================================
   MOBILE SIDEBAR
   ========================================================= */

function createMobileMenu() {

    // Don't create it twice
    if (document.getElementById("mobileMenuButton")) {
        return;
    }

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) {
        return;
    }

    // Create hamburger button
    const menuButton = document.createElement("button");

    menuButton.id = "mobileMenuButton";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Open menu");

    document.body.appendChild(menuButton);


    // Create dark overlay
    const overlay = document.createElement("div");

    overlay.id = "menuOverlay";

    document.body.appendChild(overlay);


    // Open menu
    menuButton.addEventListener("click", function () {
        sidebar.classList.add("mobile-open");
        overlay.classList.add("show");
    });


    // Close menu when clicking outside
    overlay.addEventListener("click", function () {
        sidebar.classList.remove("mobile-open");
        overlay.classList.remove("show");
    });


    // Close menu after selecting a page
    const links = sidebar.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            sidebar.classList.remove("mobile-open");
            overlay.classList.remove("show");

        });

    });
}


/* =========================================================
   STUDY HISTORY
   ========================================================= */

function getStudyHistory() {

    return JSON.parse(
        localStorage.getItem("studyHistory") || "{}"
    );

}


/* ---------- START STUDYING ---------- */

function startHistoryTimer() {

    const existingStart = localStorage.getItem("studyStartTime");

    // Don't restart if already studying
    if (!existingStart) {

        localStorage.setItem(
            "studyStartTime",
            Date.now().toString()
        );

    }

}


/* ---------- FINISH STUDYING ---------- */

function finishHistoryTimer() {

    const startTime = Number(
        localStorage.getItem("studyStartTime")
    );

    if (!startTime) {
        return;
    }

    const finishTime = Date.now();

    let studiedMilliseconds =
        finishTime - startTime;

    // Prevent strange values
    if (studiedMilliseconds < 0) {
        studiedMilliseconds = 0;
    }

    const minutes = Math.floor(
        studiedMilliseconds / (1000 * 60)
    );

    // Use the DATE ON WHICH STUDY STARTED.
    // This is important for night study.
    const startDate = new Date(startTime);

    const dateKey =
        startDate.getFullYear() +
        "-" +
        String(startDate.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(startDate.getDate()).padStart(2, "0");


    const history = getStudyHistory();


    if (!history[dateKey]) {

        history[dateKey] = {
            minutes: 0,
            sessions: 0
        };

    }


    history[dateKey].minutes += minutes;
    history[dateKey].sessions += 1;


    localStorage.setItem(
        "studyHistory",
        JSON.stringify(history)
    );


    // Clear current session
    localStorage.removeItem("studyStartTime");


    console.log(
        "Study session saved:",
        minutes,
        "minutes on",
        dateKey
    );

}


/* =========================================================
   CONNECT TO YOUR EXISTING START / FINISH BUTTONS
   ========================================================= */

function connectStudyButtons() {

    const buttons = document.querySelectorAll("button");

    buttons.forEach(function (button) {

        const text =
            button.textContent.trim().toLowerCase();


        if (text.includes("start studying")) {

            button.addEventListener(
                "click",
                startHistoryTimer
            );

        }


        if (text.includes("finish studying")) {

            button.addEventListener(
                "click",
                finishHistoryTimer
            );

        }

    });

}


/* =========================================================
   RUN EVERYTHING
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    updateGreeting();

    updateExamCountdown();

    createMobileMenu();

    connectStudyButtons();

});


/* Update greeting every minute */
setInterval(updateGreeting, 60000);


/* Update countdown every hour */
setInterval(updateExamCountdown, 3600000);