document.addEventListener("DOMContentLoaded", function () {

    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    loadGlobalQuestions();
    loadFileDiscussions();
});


// ================= GLOBAL SECTION =================

function postGlobalQuestion() {

    const input = document.getElementById("globalQuestionInput");
    if (!input.value.trim()) return;

    let globalQuestions = JSON.parse(localStorage.getItem("globalQuestions")) || [];

    globalQuestions.push({
        id: Date.now(),
        user: JSON.parse(localStorage.getItem("currentUser")).name,
        question: input.value,
        answers: [],
        createdBy: JSON.parse(localStorage.getItem("currentUser")).email
    });

    localStorage.setItem("globalQuestions", JSON.stringify(globalQuestions));
    input.value = "";
    loadGlobalQuestions();
}

function loadGlobalQuestions() {

    const container = document.getElementById("globalQuestionsContainer");
    container.innerHTML = "";

    let globalQuestions = JSON.parse(localStorage.getItem("globalQuestions")) || [];
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    globalQuestions.reverse().forEach(q => {

        const div = document.createElement("div");
        div.className = "question-box";

        div.innerHTML = `<strong>${q.user}:</strong> ${q.question}`;

        // DELETE button (only owner)
        if (q.createdBy === currentUser.email) {
            const del = document.createElement("button");
            del.innerText = "Delete";
            del.style.marginLeft = "10px";
            del.onclick = () => deleteGlobalQuestion(q.id);
            div.appendChild(del);
        }

        // Answers
        if (q.answers.length > 0) {
            q.answers.forEach(a => {
                const ans = document.createElement("div");
                ans.className = "answer-box";
                ans.innerText = `${a.user}: ${a.answer}`;
                div.appendChild(ans);
            });
        } else {
            const badge = document.createElement("span");
            badge.innerText = " No replies yet ";
            badge.style.color = "red";
            div.appendChild(badge);
        }

        const input = document.createElement("input");
        input.placeholder = "Write answer...";

        const btn = document.createElement("button");
        btn.innerText = "Reply";

        btn.onclick = function () {
            addGlobalAnswer(q.id, input.value);
        };

        div.appendChild(document.createElement("br"));
        div.appendChild(input);
        div.appendChild(btn);

        container.appendChild(div);
    });
}

function addGlobalAnswer(id, answerText) {

    if (!answerText.trim()) return;

    let globalQuestions = JSON.parse(localStorage.getItem("globalQuestions")) || [];

    const question = globalQuestions.find(q => q.id === id);

    if (!question.answers) question.answers = [];

    question.answers.push({
        user: JSON.parse(localStorage.getItem("currentUser")).name,
        answer: answerText,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("globalQuestions", JSON.stringify(globalQuestions));
    loadGlobalQuestions();
}

function deleteGlobalQuestion(id) {

    let globalQuestions = JSON.parse(localStorage.getItem("globalQuestions")) || [];

    globalQuestions = globalQuestions.filter(q => q.id !== id);

    localStorage.setItem("globalQuestions", JSON.stringify(globalQuestions));
    loadGlobalQuestions();
}


// ================= FILE DISCUSSIONS =================

function loadFileDiscussions() {

    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    let fileDiscussions = JSON.parse(localStorage.getItem("fileDiscussions")) || [];
    const container = document.getElementById("fileDiscussionsContainer");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    container.innerHTML = "";

    notes.forEach(note => {

        let discussion = fileDiscussions.find(d => d.noteId === note.id);

        // Prevent crash if discussion missing
        if (!discussion) {
            discussion = { noteId: note.id, questions: [] };
            fileDiscussions.push(discussion);
            localStorage.setItem("fileDiscussions", JSON.stringify(fileDiscussions));
        }

        const card = document.createElement("div");
        card.className = "discussion-card";

        const left = document.createElement("div");
        left.className = "discussion-left";

        left.innerHTML = `<h3>${note.title}</h3>`;

        // Post question under file
        const questionInput = document.createElement("input");
        questionInput.placeholder = "Ask question about this file...";

        const questionBtn = document.createElement("button");
        questionBtn.innerText = "Post";

        questionBtn.onclick = function () {
            addFileQuestion(note.id, questionInput.value);
        };

        left.appendChild(questionInput);
        left.appendChild(questionBtn);

        discussion.questions.forEach(q => {

            const qDiv = document.createElement("div");
            qDiv.className = "question-box";
            qDiv.innerHTML = `<strong>${q.user}:</strong> ${q.question}`;

            // Delete own question
            if (q.createdBy === currentUser.email) {
                const del = document.createElement("button");
                del.innerText = "Delete";
                del.style.marginLeft = "10px";
                del.onclick = () => deleteFileQuestion(note.id, q.id);
                qDiv.appendChild(del);
            }

            if (q.answers && q.answers.length > 0) {
                q.answers.forEach(a => {
                    const ans = document.createElement("div");
                    ans.className = "answer-box";
                    ans.innerText = `${a.user}: ${a.answer}`;
                    qDiv.appendChild(ans);
                });
            } else {
                const badge = document.createElement("span");
                badge.innerText = " No replies yet ";
                badge.style.color = "red";
                qDiv.appendChild(badge);
            }

            const input = document.createElement("input");
            input.placeholder = "Write answer...";

            const btn = document.createElement("button");
            btn.innerText = "Reply";

            btn.onclick = function () {
                addFileAnswer(note.id, q.id, input.value);
            };

            qDiv.appendChild(document.createElement("br"));
            qDiv.appendChild(input);
            qDiv.appendChild(btn);

            left.appendChild(qDiv);
        });

        const right = document.createElement("div");
        right.className = "discussion-right";
        right.innerHTML = `
            <strong>Uploaded by:</strong><br>${note.uploadedBy}
        `;

        card.appendChild(left);
        card.appendChild(right);

        container.appendChild(card);
    });
}

function addFileQuestion(noteId, questionText) {

    if (!questionText.trim()) return;

    let fileDiscussions = JSON.parse(localStorage.getItem("fileDiscussions")) || [];
    const discussion = fileDiscussions.find(d => d.noteId === noteId);

    discussion.questions.push({
        id: Date.now(),
        user: JSON.parse(localStorage.getItem("currentUser")).name,
        question: questionText,
        answers: [],
        createdBy: JSON.parse(localStorage.getItem("currentUser")).email
    });

    localStorage.setItem("fileDiscussions", JSON.stringify(fileDiscussions));
    loadFileDiscussions();
}

function addFileAnswer(noteId, questionId, answerText) {

    if (!answerText.trim()) return;

    let fileDiscussions = JSON.parse(localStorage.getItem("fileDiscussions")) || [];
    const discussion = fileDiscussions.find(d => d.noteId === noteId);
    const question = discussion.questions.find(q => q.id === questionId);

    if (!question.answers) question.answers = [];

    question.answers.push({
        user: JSON.parse(localStorage.getItem("currentUser")).name,
        answer: answerText,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("fileDiscussions", JSON.stringify(fileDiscussions));
    loadFileDiscussions();
}

function deleteFileQuestion(noteId, questionId) {

    let fileDiscussions = JSON.parse(localStorage.getItem("fileDiscussions")) || [];
    const discussion = fileDiscussions.find(d => d.noteId === noteId);

    discussion.questions = discussion.questions.filter(q => q.id !== questionId);

    localStorage.setItem("fileDiscussions", JSON.stringify(fileDiscussions));
    loadFileDiscussions();
}