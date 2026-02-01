// Always get fresh doubts from localStorage
function getDoubts() {
    return JSON.parse(localStorage.getItem("doubts")) || [];
}

// Save new doubt
function submitDoubt(name, question, details) {

    let doubts = getDoubts(); // FIXED

    const newDoubt = {
        id: Date.now(),
        name,
        question,
        details: details || "No extra details provided",
        time: new Date().toLocaleString(),
        answers: []
    };

    doubts.push(newDoubt);
    localStorage.setItem("doubts", JSON.stringify(doubts));
}

// Load doubts in answer.html
function loadDoubts() {
    let doubts = getDoubts();  // FIXED

    const container = document.getElementById("doubtList");
    if (!container) return;

    container.innerHTML = "";

    if (doubts.length === 0) {
        container.innerHTML = `<p>No doubts yet. Ask one!</p>`;
        return;
    }

    doubts.forEach((d) => {
        const card = document.createElement("div");
        card.className = "note-card";

        card.innerHTML = `
            <h3>${d.question}</h3>
            <p>${d.details}</p>
            <small><b>Asked by:</b> ${d.name}</small><br>
            <small><b>Time:</b> ${d.time}</small>

            <div style="margin-top:10px;">
                <input 
                    type="text" 
                    placeholder="Write a reply..." 
                    id="reply-${d.id}" 
                    style="width: 80%; padding:5px;"
                >
                <button onclick="addReply(${d.id})">Reply</button>
            </div>

            <div id="answers-${d.id}" style="margin-top:10px;"></div>
        `;

        container.appendChild(card);

        loadReplies(d);
    });
}

// Save reply
function addReply(id) {
    let doubts = getDoubts(); // FIXED

    const input = document.getElementById(`reply-${id}`);
    const text = input.value.trim();
    if (!text) return;

    doubts = doubts.map(d => {
        if (d.id === id) {
            d.answers.push({
                text,
                time: new Date().toLocaleString()
            });
        }
        return d;
    });

    localStorage.setItem("doubts", JSON.stringify(doubts));
    loadDoubts();
}

// Load replies
function loadReplies(doubt) {
    const box = document.getElementById(`answers-${doubt.id}`);
    if (!box) return;

    box.innerHTML = "";

    doubt.answers.forEach(a => {
        const div = document.createElement("div");
        div.style.marginTop = "5px";
        div.style.padding = "6px";
        div.style.background = "#f5f5f5";
        div.style.borderRadius = "5px";

        div.innerHTML = `
            <p><b>Reply:</b> ${a.text}</p>
            <small>${a.time}</small>
        `;

        box.appendChild(div);
    });
}

// Search
function searchDoubts() {
    let doubts = getDoubts();  // FIXED
    const text = document.getElementById("searchBar").value.toLowerCase();
    const container = document.getElementById("doubtList");

    container.innerHTML = "";

    const filtered = doubts.filter(d =>
        d.question.toLowerCase().includes(text) ||
        d.details.toLowerCase().includes(text) ||
        d.name.toLowerCase().includes(text)
    );

    if (filtered.length === 0) {
        container.innerHTML = "<p>No matching results.</p>";
        return;
    }

    filtered.forEach(d => {
        const card = document.createElement("div");
        card.className = "note-card";

        card.innerHTML = `
            <h3>${d.question}</h3>
            <p>${d.details}</p>
            <small><b>Asked by:</b> ${d.name}</small><br>
            <small>${d.time}</small>
        `;

        container.appendChild(card);
    });
}

// Auto load
loadDoubts();
