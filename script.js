// ======================
// TAB SYSTEM
// ======================

const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(t =>
            t.classList.remove("active")
        );

        pages.forEach(p =>
            p.classList.remove("active")
        );

        tab.classList.add("active");

        document
            .getElementById(tab.dataset.tab)
            .classList.add("active");

    });

});

// ======================
// ALARM SYSTEM
// ======================

let alarms =
JSON.parse(
localStorage.getItem("alarms")
) || [];

function saveData(){

    localStorage.setItem(
        "alarms",
        JSON.stringify(alarms)
    );

}

function renderAlarms(){

    const list =
    document.getElementById("alarmList");

    if(!list) return;

    list.innerHTML = "";

    if(alarms.length === 0){

        list.innerHTML = `
        <div class="alarmCard">
            Chưa có báo thức nào
        </div>
        `;

        return;

    }

    alarms.forEach((alarm,index)=>{

        list.innerHTML += `
        <div class="alarmCard">

            <div class="alarmTime">
                ${alarm.time}
            </div>

            <div>
                ${alarm.label || "Báo thức"}
            </div>

            <br>

            <button onclick="deleteAlarm(${index})">
                Xóa
            </button>

        </div>
        `;

    });

}

function saveAlarm(){

    const time =
    document.getElementById("alarmTime").value;

    const label =
    document.getElementById("alarmLabel").value;

    const ringtone =
    document.getElementById("ringtoneSelect").value;

    if(!time){

        alert("Chọn giờ trước");
        return;

    }

    alarms.push({

        time: time,
        label: label,
        ringtone: ringtone,
        active: true

    });

    saveData();

    renderAlarms();

    document.getElementById(
        "alarmModal"
    ).style.display = "none";

}

function deleteAlarm(index){

    alarms.splice(index,1);

    saveData();

    renderAlarms();

}

const addBtn =
document.getElementById("addAlarm");

if(addBtn){

    addBtn.onclick = ()=>{

        document.getElementById(
            "alarmModal"
        ).style.display = "flex";

    };

}

// ======================
// CLOCK
// ======================

function updateClock(){

    const now = new Date();

    const time =
    now.toLocaleTimeString();

    const date =
    now.toLocaleDateString();

    const clockTime =
    document.getElementById("clockTime");

    const clockDate =
    document.getElementById("clockDate");

    if(clockTime)
        clockTime.innerText = time;

    if(clockDate)
        clockDate.innerText = date;

}

setInterval(updateClock,1000);

updateClock();

// ======================
// CHECK ALARM
// ======================

function checkAlarms(){

    const now = new Date();

    const currentTime =

        String(now.getHours())
        .padStart(2,"0")

        + ":"

        + String(now.getMinutes())
        .padStart(2,"0");

    alarms.forEach(alarm=>{

        if(
            alarm.active &&
            alarm.time === currentTime
        ){

            try{

                new Audio(
                    alarm.ringtone
                ).play();

            }catch(err){}

        }

    });

}

setInterval(checkAlarms,30000);

// ======================
// STOPWATCH
// ======================

let sw = 0;

let swInterval = null;

let swRunning = false;

function startSW(){

    if(swRunning) return;

    swRunning = true;

    swInterval = setInterval(()=>{

        sw++;

        const h =
        Math.floor(sw/3600);

        const m =
        Math.floor(
            (sw%3600)/60
        );

        const s =
        sw%60;

        document.getElementById(
            "swDisplay"
        ).innerText =

        String(h).padStart(2,"0")
        + ":"
        + String(m).padStart(2,"0")
        + ":"
        + String(s).padStart(2,"0");

    },1000);

}

function pauseSW(){

    clearInterval(swInterval);

    swRunning = false;

}

function resetSW(){

    clearInterval(swInterval);

    swRunning = false;

    sw = 0;

    document.getElementById(
        "swDisplay"
    ).innerText = "00:00:00";

}

// ======================
// TIMER
// ======================

let timerInterval = null;

function startTimer(){

    const input =
    document.getElementById(
        "timerMinutes"
    );

    let minutes =
    parseInt(input.value);

    if(
        isNaN(minutes)
        ||
        minutes <= 0
    ){

        alert(
            "Nhập số phút hợp lệ"
        );

        return;

    }

    let seconds =
    minutes * 60;

    clearInterval(
        timerInterval
    );

    updateTimerDisplay(seconds);

    timerInterval =
    setInterval(()=>{

        seconds--;

        updateTimerDisplay(
            seconds
        );

        if(seconds <= 0){

            clearInterval(
                timerInterval
            );

            try{

                new Audio(
                "sounds/alarm1.mp3"
                ).play();

            }catch(err){}

            alert(
                "⏰ Hết giờ!"
            );

        }

    },1000);

}

function updateTimerDisplay(seconds){

    const m =
    Math.floor(seconds/60);

    const s =
    seconds % 60;

    document.getElementById(
        "timerDisplay"
    ).innerText =

    String(m).padStart(2,"0")
    + ":"
    + String(s).padStart(2,"0");

}

// ======================

renderAlarms();
