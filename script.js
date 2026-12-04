
const defaultQuestions = [
["Muhammad Shayboniyxon qaysi sulolaga asos solgan?","👑",["Shayboniylar","Ashtarxoniylar","Mang‘itlar"],0],
["Shayboniyxon Movarounnahrni qaysi yilda egallagan?","🏰",["1405-yilda","1500-yilda","1601-yilda"],1],
["Ashtarxoniylar qaysi suloladan keyin hokimiyatga kelgan?","📜",["Mang‘itlar","Temuriylar","Shayboniylar"],2],
["Mang‘itlar sulolasi Buxoroda qachondan hukmronlik qilgan?","👑",["1756-yildan","1500-yildan","1800-yildan"],0],
["Xiva xonligining poytaxti qaysi shahar?","🕌",["Buxoro","Xiva","Qo‘qon"],1],
["Qo‘qon xonligiga qaysi sulola asos solgan?","🏯",["Mang‘itlar","Shayboniylar","Minglar"],2],
["Amir Temur davlatining poytaxti qaysi shahar edi?","👑",["Samarqand","Toshkent","Xiva"],0],
["Mirzo Ulug‘bek qaysi sohada mashhur bo‘lgan?","🔭",["Harbiy ish","Astronomiya","Savdo"],1],
["Bobur qaysi mashhur asarni yozgan?","📚",["Qutadg‘u bilig","Hibat ul-haqoyiq","Boburnoma"],2],
["Movarounnahr qaysi hududga nisbatan ishlatilgan?","🗺️",["Amudaryo va Sirdaryo oralig‘i","Misr","Hindiston"],0],
["Buxoro xonligida hukmdor qanday atalgan?","🏛️",["Sulton","Amir","Xoqon"],1],
["Muhammad Shayboniyxon qachon vafot etgan?","⚔️",["1500-yilda","1526-yilda","1510-yilda"],2],
["Buxorodagi mashhur tarixiy majmua qaysi?","🕌",["Labi Hovuz","Registon","Ichan qal’a"],0],
["Abdullaxon II qaysi sulolaga mansub?","📜",["Ashtarxoniylar","Shayboniylar","Mang‘itlar"],1],
["Xivadagi ichki qal’a qanday ataladi?","🏰",["Ark","Registon","Ichan qal’a"],2],
["Qo‘qon xonligining asoschisi kim?","👑",["Shohruxbiy","Amir Nasrullo","Abdullaxon II"],0],
["Buxoro amirligining mashhur hukmdori kim?","👑",["Bobur","Amir Nasrullo","Ulug‘bek"],1],
["Ashtarxoniylarning boshqa nomi qaysi?","📜",["Mang‘itlar","Minglar","Joniylar"],2],
["Qo‘qon xonligining poytaxti qaysi shahar?","🏙️",["Qo‘qon","Buxoro","Samarqand"],0],
["Buxoro, Xiva va Qo‘qon davlatlari qaysi davrda mavjud bo‘lgan?","🌍",["Qadimgi davr","XVI–XIX asrlar","XXI asr"],1]
];

let questions = JSON.parse(localStorage.getItem("myQuestions")) || defaultQuestions.map(q => ({
    q: q[0], img: q[1], a: q[2], correct: q[3]
}));

let current = 0;
let correct = 0;
let wrong = 0;
let selected = false;
let student = {};
let editingQuestion = -1;

function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function startTest() {
    const ism = document.getElementById("ism").value.trim();
    const familya = document.getElementById("familya").value.trim();

    if (!ism || !familya) {
        alert("Ism va familiyangizni kiriting!");
        return;
    }

    if (questions.length !== 20) {
        alert("Testda aynan 20 ta savol bo‘lishi kerak!");
        return;
    }

    student = { ism, familya };
    current = 0;
    correct = 0;
    wrong = 0;
    showPage("quiz");
    loadQuestion();
}

function loadQuestion() {
    selected = false;
    const q = questions[current];

    document.getElementById("counter").textContent = `${current + 1} / 20`;
    document.getElementById("questionNumber").textContent = `SAVOL ${current + 1}`;
    document.getElementById("questionImage").textContent = q.img;
    document.getElementById("questionText").textContent = q.q;
    document.getElementById("progressBar").style.width = ((current + 1) / 20 * 100) + "%";
    document.getElementById("correctCount").textContent = correct;
    document.getElementById("wrongCount").textContent = wrong;
    document.getElementById("nextBtn").disabled = true;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    q.a.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer";
        button.textContent = String.fromCharCode(65 + index) + ". " + answer;
        button.onclick = () => checkAnswer(index, button);
        answers.appendChild(button);
    });
}

function checkAnswer(index, button) {
    if (selected) return;
    selected = true;

    const q = questions[current];
    const buttons = document.querySelectorAll(".answer");

    buttons.forEach(b => b.disabled = true);

    if (index === q.correct) {
        correct++;
        button.classList.add("correct");
    } else {
        wrong++;
        button.classList.add("wrong");
        buttons[q.correct].classList.add("correct");
    }

    document.getElementById("correctCount").textContent = correct;
    document.getElementById("wrongCount").textContent = wrong;
    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
    if (!selected) return;
    current++;

    if (current < 20) {
        loadQuestion();
    } else {
        finishTest();
    }
}

function finishTest() {
    let grade = 2;
    if (correct >= 17) grade = 5;
    else if (correct >= 12) grade = 4;
    else if (correct >= 8) grade = 3;

    const result = {
        ism: student.ism,
        familya: student.familya,
        correct,
        wrong,
        grade,
        date: new Date().toLocaleString("uz-UZ")
    };

    const results = JSON.parse(localStorage.getItem("historyResults") || "[]");
    results.push(result);
    localStorage.setItem("historyResults", JSON.stringify(results));

    document.getElementById("score").textContent = correct + "/20";
    document.getElementById("grade").textContent = "Baho: " + grade;
    document.getElementById("rightResult").textContent = correct;
    document.getElementById("wrongResult").textContent = wrong;
    document.getElementById("studentName").textContent = student.ism + " " + student.familya;

    showPage("result");
}

function adminOpen() {
    showPage("admin");
    document.getElementById("adminLogin").style.display = "block";
    document.getElementById("adminDashboard").style.display = "none";
    document.getElementById("loginError").textContent = "";
}

function adminLogin() {
    const login = document.getElementById("adminUsername").value;
    const password = document.getElementById("adminPassword").value;

    if (login === "admin373" && password === "Mustafo@2026") {
        document.getElementById("adminLogin").style.display = "none";
        document.getElementById("adminDashboard").style.display = "block";
        showResults();
        renderQuestions();
    } else {
        document.getElementById("loginError").textContent = "Login yoki parol noto‘g‘ri!";
    }
}

function showResults() {
    const results = JSON.parse(localStorage.getItem("historyResults") || "[]");
    document.getElementById("totalStudents").textContent = results.length;

    let total = 0;
    results.forEach(r => total += r.correct);

    document.getElementById("averageScore").textContent =
        results.length ? (total / results.length).toFixed(1) + "/20" : "0";

    const table = document.getElementById("resultsTable");
    table.innerHTML = "";

    results.forEach(r => {
        const row = document.createElement("tr");
        [r.ism + " " + r.familya, "✅ " + r.correct + "/20", "❌ " + r.wrong, r.grade, r.date]
            .forEach(value => {
                const td = document.createElement("td");
                td.textContent = value;
                row.appendChild(td);
            });
        table.appendChild(row);
    });
}

function saveQuestions() {
    localStorage.setItem("myQuestions", JSON.stringify(questions));
}

function renderQuestions() {
    const list = document.getElementById("questionList");
    list.innerHTML = "";

    questions.forEach((q, i) => {
        const div = document.createElement("div");
        div.className = "question-item";

        const title = document.createElement("p");
        title.textContent = (i + 1) + ". " + q.q;

        const edit = document.createElement("button");
        edit.textContent = "✏️ Tahrirlash";
        edit.onclick = () => editQuestion(i);

        const del = document.createElement("button");
        del.textContent = "🗑️ O‘chirish";
        del.className = "delete";
        del.onclick = () => {
            if (questions.length <= 20) {
                alert("Testda 20 ta savol bo‘lishi kerak. Boshqa savol bilan almashtiring!");
                return;
            }
            if (confirm("Savolni o‘chirasizmi?")) {
                questions.splice(i, 1);
                saveQuestions();
                renderQuestions();
            }
        };

        div.append(title, edit, del);
        list.appendChild(div);
    });
}

function addQuestion() {
    const q = document.getElementById("newQuestion").value.trim();
    const img = document.getElementById("newImage").value.trim();
    const a = [
        document.getElementById("option1").value.trim(),
        document.getElementById("option2").value.trim(),
        document.getElementById("option3").value.trim()
    ];

    const answer = Number(document.getElementById("rightAnswer").value);

    if (!q || !a.every(x => x)) {
        alert("Savol va 3 ta variantni kiriting!");
        return;
    }

    const newData = { q, img: img || "🏛️", a, correct: answer };

    if (editingQuestion === -1) {
        if (questions.length >= 20) {
            alert("20 ta savol bor. Avval bittasini tahrirlang!");
            return;
        }
        questions.push(newData);
    } else {
        questions[editingQuestion] = newData;
        editingQuestion = -1;
    }

    saveQuestions();
    clearForm();
    renderQuestions();
    alert("Savol saqlandi!");
}

function editQuestion(i) {
    const q = questions[i];
    editingQuestion = i;

    document.getElementById("newQuestion").value = q.q;
    document.getElementById("newImage").value = q.img;
    document.getElementById("option1").value = q.a[0];
    document.getElementById("option2").value = q.a[1];
    document.getElementById("option3").value = q.a[2];
    document.getElementById("rightAnswer").value = q.correct;

    document.getElementById("newQuestion").scrollIntoView({ behavior: "smooth" });
}

function clearForm() {
    editingQuestion = -1;
    document.getElementById("newQuestion").value = "";
    document.getElementById("newImage").value = "";
    document.getElementById("option1").value = "";
    document.getElementById("option2").value = "";
    document.getElementById("option3").value = "";
    document.getElementById("rightAnswer").value = "0";
}

function adminLogout() {
    document.getElementById("adminUsername").value = "";
    document.getElementById("adminPassword").value = "";
    adminOpen();
}
