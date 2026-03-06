// Quiz Questions and Answers
const QUESTIONS = [
  { id: 1, diff: "Einfach", q: "Was macht ein if-Statement in Python?",
    a: ["Es trifft eine Entscheidung", "Es startet eine Endlosschleife", "Es beendet immer das Programm"], c: 0 },
  { id: 2, diff: "Einfach", q: "Welche Funktion liest Tastatureingaben?",
    a: ["input()", "print()", "len()"], c: 0 },
  { id: 3, diff: "Einfach", q: "Welche if-Syntax ist korrekt?",
    a: ["if x > 5:", "if (x > 5)", "if x > 5 then"], c: 0 },
  { id: 4, diff: "Einfach", q: "Welche Funktion gibt Text auf dem Bildschirm aus?",
    a: ["show()", "print()", "out()"], c: 1 },
  { id: 5, diff: "Einfach", q: "Was ist das Ergebnis von 3 == 3?",
    a: ["True", "False", "Fehler"], c: 0 },

  { id: 6, diff: "Mittel", q: "Wofür nutzt man 'else' nach einem 'if'?",
    a: ["Alternative ausführen", "Schleife beenden", "Variable löschen"], c: 0 },
  { id: 7, diff: "Mittel", q: "Welche ist ein gültiger Variablenname?",
    a: ["2name", "name", "na-me"], c: 1 },
  { id: 8, diff: "Mittel", q: "Was gibt len([1, 2, 3]) zurück?",
    a: ["2", "3", "Fehler"], c: 1 },
  { id: 9, diff: "Mittel", q: "Welcher Datentyp ist \"5\"?",
    a: ["Integer", "String", "Float"], c: 1 },
  { id: 10, diff: "Mittel", q: "Welche Schleife wiederholt Elemente?",
    a: ["repeat", "for", "do-until"], c: 1 },

  { id: 11, diff: "Schwer", q: "Welcher Operator bedeutet 'ungleich'?",
    a: ["==", "!=", "="], c: 1 },
  { id: 12, diff: "Schwer", q: "Was ist eine Liste?",
    a: ["Sammlung von Werten", "Funktion", "Operator"], c: 0 },
  { id: 13, diff: "Schwer", q: "Operator für ganzzahlige Division?",
    a: ["%", "//", "/"], c: 1 },
  { id: 14, diff: "Schwer", q: "Was ergibt int(\"3\")?",
    a: ["\"3\"", "3", "Fehler"], c: 1 },
  { id: 15, diff: "Schwer", q: "Welche Operation ist korrekt?",
    a: ["x => 10", "x =>= 10", "x >= 10"], c: 2 },
];

// UI elements
const quizDiv = document.getElementById("quiz");
const resultDiv = document.getElementById("result");
const taskSection = document.getElementById("task");

// Quiz
function renderQuiz() {
  let html = "";
  const groups = ["Einfach", "Mittel", "Schwer"];

  groups.forEach(group => {
    html += `<h2 class="section-title">${group}</h2>`;
    QUESTIONS.filter(q => q.diff === group).forEach(q => {
      html += `<div class="card">
        <div class="question"><strong>${q.id}.</strong> ${q.q}</div>
        <div class="options">`;

      q.a.forEach((opt, idx) => {
        html += `
          <label>
            <input type="radio" name="q${q.id}" value="${idx}"> ${opt}
          </label>`;
      });

      html += `</div></div>`;
    });
  });

  quizDiv.innerHTML = html;
}

// Answer collection and score
function collectAnswers() {
  const answers = {};
  QUESTIONS.forEach(q => {
    const chosen = document.querySelector(`input[name=q${q.id}]:checked`);
    if (chosen) answers[q.id] = Number(chosen.value);
  });
  return answers;
}

function grade(answers) {
  let score = 0;
  QUESTIONS.forEach(q => {
    if (answers[q.id] === q.c) score++;
  });
  return score;
}

// Picture and little Message 
function getResultContent(score) {
  if (score <= 5) {
    return {
      img: "bild1.jpg",
      msg: "Du schaffst das, suche dir im Internet gerne Hilfestellungen :)"
    };
  }
  if (score <= 9) {
    return {
      img: "bild2.jpg",
      msg: "Weiter so, du bist auf einem guten Weg!"
    };
  }
  if (score <= 14) {
    return {
      img: "bild3.jpg",
      msg: "Geschafft! Du kannst deine Aufgabe beginnen."
    };
  }
  return {
    img: "bild4.jpg",
    msg: "Volle Punktzahl! Respekt :) nun weiter zur Aufgabe!"
  };
}

// Show Feedback
document.getElementById("submit").addEventListener("click", () => {
  const answers = collectAnswers();
  const score = grade(answers);

  const feedback = getResultContent(score);

  resultDiv.innerHTML = `
    <p><strong>Score: ${score}/15</strong></p>
    <img src="${feedback.img}" style="max-width: 300px; border-radius: 10px;">
    <p>${feedback.msg}</p>
  `;

  // Only show Task if 10/15 points are scored
  
if (score >= 10) {
  document.getElementById("beginner-task-content").innerHTML = `
    <h3>Einsteiger+ Aufgabe: Notendurchschnitt & Rückmeldung</h3>

    <p><strong>Ziel:</strong><br>
    Schreibe ein Python-Programm, das drei Schulnoten (1–6, auch Kommazahlen) einliest,
    den Durchschnitt berechnet (auf 2 Nachkommastellen gerundet) und anschließend
    eine passende Rückmeldung ausgibt.</p>

    <h4>Anforderungen:</h4>
    <ol>
      <li>Frage nacheinander nach drei Noten: <code>note1</code>, <code>note2</code>, <code>note3</code>.</li>
      <li>Wandle jede Eingabe mit <code>float()</code> zu einer Zahl um.</li>
      <li>Prüfe, ob jede Note im Bereich von <strong>1 bis 6</strong> liegt. Falls nicht → Fehlermeldung.</li>
      <li>Berechne den Durchschnitt und gib ihn aus, z. B. <code>Durchschnitt: 2.67</code>.</li>
      <li>Gib anschließend folgende Rückmeldung aus:
        <ul>
          <li><code><= 2.0</code>: „Sehr gut!“</li>
          <li><code><= 3.0</code>: „Gut!“</li>
          <li><code><= 4.0</code>: „Bestanden.“</li>
          <li>sonst: „Nicht bestanden.“</li>
        </ul>
      </li>
    </ol>

    <h4>Wichtige Bausteine:</h4>
    <ul>
      <li><code>input()</code></li>
      <li><code>float()</code></li>
      <li><code>print()</code></li>
      <li><code>if / elif / else</code></li>
      <li><code>round(zahl, 2)</code></li>
    </ul>

    <h4>Beispiele:</h4>
    <pre><code>Eingaben: 1.7, 2.3, 2.0   → Durchschnitt 2.00 → "Gut!"
Eingaben: 3, 4, 4.5       → Durchschnitt 3.83 → "Bestanden."
Eingaben: 1, 1, 1         → Durchschnitt 1.00 → "Sehr gut!"</code></pre>

    <p><strong>Dateiname deiner Lösung:</strong> <code>notendurchschnitt.py</code></p>

    <p><strong>Ausführen (Terminal):</strong><br>
    <code>python notendurchschnitt.py</code></p>

    <p><em>Hinweis:</em> Diese Aufgabe findest du auch als Textdatei im Projektordner:<br>
    <code>aufgabe_anfaenger.txt</code></p>
  `;

  taskSection.style.display = "block";

  } else {
    taskSection.style.display = "none";
  }
});

// Reset
document.getElementById("reset").addEventListener("click", () => {
  resultDiv.innerHTML = "";
  taskSection.style.display = "none";
  renderQuiz();
});

// Start
renderQuiz();