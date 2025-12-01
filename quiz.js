// ===================== //
//     LISTA PYTAŃ       //
// ===================== //

const questions = [
  { q: "Jaki jest numer na pogotowie ?", options: ["997", "998", "999"], answer: 2 },
  { q: "Jaki jest numer alarmowy ?", options: ["111", "112", "123", "121"], answer: 1 },
  { q: "Kartę rowerową wydaje nieodpłatnie, za pisemną zgodą rodzica lub opiekuna", options: ["dyrektor szkoły", "burmistrz", "senator", "radny"], answer: 0 },

  { q: "Czego nie można robić podczas jazdy rowerem",
    options: ["doczepiać się (trzymać się) innych pojazdów", "wyprzedzać innych uczestników ruchu", "zawracać w miejscach do tego przeznaczonych"],
    answer: 0 },

  { q: "Jednym z wymogów do zdobycia karty rowerowej jest",
    options: ["ukończenie dziesiątego roku życia", "ukończenie dziewiątego roku życia", "ukończenie ósmego roku życia"],
    answer: 0 },

  { q: "W zorganizowanej kolumnie może jechać maksymalnie",
    options: ["20 rowerów", "10 rowerów", "15 rowerów"],
    answer: 2 },

  { q: "Maksymalna odległość między rowerami poruszającymi się w kolumnie rowerów jednośladowych wynosi",
    options: ["3 metry", "5 metrów", "8 metrów"],
    answer: 1 },

  { q: "Odstępy między kolumnami rowerzystów powinny wynosić",
    options: ["200 metrów", "100 metrów", "50 metrów"],
    answer: 0 },

  { q: "Nie wymaga się uprawnienia do kierowania rowerem od osoby, która ukończyła",
    options: ["13 lat", "16 lat", "18 lat"],
    answer: 2 },

  { q: "Kiedy piesi mogą przekraczać jezdnię poza przejściami dla pieszych?",
    options: ["nigdy", "gdy odległość od przejścia jest większa niż 100 metrów", "tylko poza obszarem zabudowanym"],
    answer: 1 },

  { q: "Kierujący rowerem powinien w kolejności stosować się do",
    options: ["sygnalizacji świetlnej, poleceń policjanta kierującego ruchem, znaków drogowych",
              "poleceń policjanta kierującego ruchem, sygnalizacji świetlnej, znaków drogowych",
              "poleceń policjanta kierującego ruchem, znaków drogowych, sygnalizacji świetlnej"],
    answer: 1 },

  { q: "Dziecko w wieku 6 lat może być przewożone rowerem",
    options: ["tylko na dodatkowym siodełku", "na kierownicy, przodem do kierunku jazdy", "na kierownicy, tyłem do kierunku jazdy", "nie może być przewożone"],
    answer: 0 },

  { q: "Do kierowania rowerem po drodze publicznej osobę w wieku 12 lat uprawnia",
    options: ["zgoda wychowawcy podczas wycieczki klasowej", "pisemna zgoda rodziców", "tylko karta rowerowa"],
    answer: 2 },

  { q: "W skład obowiązkowego wyposażenia roweru wchodzi",
    options: ["komplet kluczy", "pompka", "koszyk z przodu pojazdu","dzwonek lub inny sygnał dźwiękowy"],
    answer: 3 },

  { q: "Jaki jest numer na policję ?", options: ["997", "998", "999"], answer: 0 },
  { q: "Jaki jest numer na straż pożarną ?", options: ["997", "998", "999"], answer: 1 },

  // ----- ZNAKI ----- //
  { q: "Co przedstawia ten znak?", options: ["Ustąp pierwszeństwa", "Skrzyżowanie równorzędne", "Zakaz wjazdu", "STOP"], answer: 2, img: "src/znaki/B2.svg" },
  { q: "Co przedstawia ten znak?", options: ["Ustąp pierwszeństwa", "Skrzyżowanie równorzędne", "Zakaz wjazdu", "STOP"], answer: 3, img: "src/znaki/B20.svg" },
  { q: "Co przedstawia ten znak?", options: ["Nakaz jazdy w prawo za znakiem", "Skrzyżowanie równorzędne", "Droga jednokierunkowa", "Koniec drogi z pierwszeństwem"], answer: 0, img: "src/znaki/C2.svg" },
  { q: "Co przedstawia ten znak?", options: ["Przejście dla pieszych", "STOP", "Strefa zamieszkania", "Obszar zabudowany"], answer: 0, img: "src/znaki/D6.svg" },
  { q: "Co przedstawia ten znak?", options: ["Przejście dla pieszych", "STOP", "Strefa zamieszkania", "Obszar zabudowany"], answer: 3, img: "src/znaki/D42.svg" },
  { q: "Co przedstawia ten znak?", options: ["Przejście dla pieszych", "STOP", "Strefa zamieszkania", "Obszar zabudowany"], answer: 2, img: "src/znaki/D40.svg" },
  { q: "Co przedstawia ten znak?", options: ["Nakaz jazdy w prawo za znakiem", "Ruch okrężny", "Ustąp pierwszeństwa", "Obszar zabudowany"], answer: 1, img: "src/znaki/C12.svg" },
  { q: "Co przedstawia ten znak?", options: ["Ustąp pierwszeństwa", "Ustąp pierwszeństwa rowerzyście", "Droga rowerowa", "Zakaz wjazdu rowerów"], answer: 3, img: "src/znaki/B9.svg" },
  { q: "Co przedstawia ten znak?", options: ["Przejazd dla rowerzystów", "Przejście dla pieszych", "Strefa zamieszkania", "Obszar zabudowany"], answer: 0, img: "src/znaki/D6-a.svg" },
  { q: "Co przedstawia ten znak?", options: ["Ustąp pierwszeństwa", "Skrzyżowanie równorzędne", "Przejazd kolejowo-drogowy z zaporami", "Koniec drogi z pierwszeństwem"], answer: 1, img: "src/znaki/A-5.svg" },
  { q: "Co przedstawia ten znak?", options: ["Ustąp pierwszeństwa", "Niebezpieczny zakręt", "Droga z pierwszeństwem", "Koniec drogi z pierwszeństwem"], answer: 0, img: "src/znaki/A-7.svg" },
  { q: "Co przedstawia ten znak?", options: ["Ustąp pierwszeństwa", "Niebezpieczny zakręt", "Droga z pierwszeństwem", "Koniec drogi z pierwszeństwem"], answer: 2, img: "src/znaki/D1.svg" },
  { q: "Co przedstawia ten znak?", options: ["Ustąp pierwszeństwa", "Koniec drogi z pierwszeństwem", "Droga z pierszeństwem","Przejazd kolejowo-drogowy z zaporami"], answer: 1, img: "src/znaki/D2.svg" },
  { q: "Co przedstawia ten znak?", options: ["Droga jednokierunkowa", "Nakaz jazdy prosto", "Koniec drogi z pierwszeństwem", "Droga z pierwszeństwem"], answer: 0, img: "src/znaki/D-3.svg" },

  // ----- SKRZYŻOWANIA ----- //
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["ABC", "CBA", "ACB", "CAB"], answer: 2, img: "src/skrzyżowania/quiz-1.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["ABC", "BAC", "ACB", "CBA"], answer: 3, img: "src/skrzyżowania/quiz-2.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["CBA", "CAB", "BAC", "BCA"], answer: 0, img: "src/skrzyżowania/quiz-3.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["BAC", "ACB", "ABC", "CAB"], answer: 1, img: "src/skrzyżowania/quiz-4.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["ABDC", "DABC", "DACB", "DCAB"], answer: 1, img: "src/skrzyżowania/quiz-5.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["DACB", "ABDC", "DABC", "ABCD"], answer: 3, img: "src/skrzyżowania/quiz-6.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["DACB", "ABCD", "ACBD", "CABD"], answer: 1, img: "src/skrzyżowania/quiz-7.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["AB", "BA"], answer: 1, img: "src/skrzyżowania/quiz-8.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["AB", "BA"], answer: 1, img: "src/skrzyżowania/quiz-9.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["AB", "BA"], answer: 0, img: "src/skrzyżowania/quiz-10.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["AB", "BA"], answer: 1, img: "src/skrzyżowania/quiz-11.png" },
  { q: "Jaka jest kolejność przejazdu na tym skrzyżowaniu?", options: ["AB", "BA"], answer: 0, img: "src/skrzyżowania/quiz-12.png" },
  { q: "Czy ten pojazd, chcąc skręcić w prawo musi się zatrzymać przed wjazdem na skrzyżowanie?",
    options: ["NIE", "TAK", "Tak, ale tylko gdy z jego lewej strony nadjeżdża inny pojazd"], answer: 1, img: "src/skrzyżowania/quiz-13.png" },
  { q: "Co oznacza przerywana linia namalowana na jezdni przed wjazdem na skrzyżowanie?",
    options: ["Że należy się zatrzymać", "Że należy ustąpić pierwszeństwa", "Że jest się na drodze z pierwszeństwem"], answer: 1, img: "src/skrzyżowania/quiz-14.png" },
  { q: "Co oznacza ciągła linia namalowana na jezdni przed wjazdem na skrzyżowanie?",
    options: ["Że należy się zatrzymać", "Że należy ustąpić pierwszeństwa", "Że jest się na drodze z pierwszeństwem"], answer: 0, img: "src/skrzyżowania/quiz-15.png" },
  { q: "Co oznacza linia złożona z trójkątów?",
    options: ["Że należy się zatrzymać", "Że należy ustąpić pierwszeństwa", "Że jest się na drodze z pierwszeństwem"], answer: 1, img: "src/skrzyżowania/quiz-16.png" },
];

// ===================== //
//   LOSOWANIE PYTAŃ     //
// ===================== //

let selectedQuestions = [];
let current = 0;
let score = 0;

// TIMER
let timer = 0;
let timerInterval = null;

/* ---------- helper: infer category ---------- */
function inferCategory(q) {
  if (!q) return "ogolne";
  if (q.category) return q.category;

  // patrzymy na ścieżkę obrazka
  if (q.img && typeof q.img === "string") {
    const img = q.img.toLowerCase();
    if (img.includes("/znaki/") || img.includes("znak")) return "znaki";
    if (img.includes("/skrz") || img.includes("skrzy") || img.includes("skrz")) return "skrzyzowania";
  }

  // słowa-klucze w treści pytania
  const text = (q.q || "").toLowerCase();
  if (text.includes("skrzyż") || text.includes("skrzyz")) return "skrzyzowania";
  if (text.includes("znak")) return "znaki";

  return "ogolne";
}

/* ---------- Fisher-Yates shuffle ---------- */
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- select balanced questions (no duplicates) ---------- */
function selectBalancedQuestions(allQuestions, total = 20) {
  const groups = {};

  // 1) grupowanie po kategoriach
  allQuestions.forEach(q => {
    const cat = inferCategory(q);
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(q);
  });

  // 2) shuffle każdej grupy
  Object.keys(groups).forEach(cat => {
    groups[cat] = shuffleArray(groups[cat]);
  });

  const cats = Object.keys(groups);
  const selected = [];
  const takenSet = new Set();

  // 3) round-robin
  let idx = 0;
  while (selected.length < total) {
    let anyTaken = false;

    for (let i = 0; i < cats.length && selected.length < total; i++) {
      const cat = cats[(idx + i) % cats.length];
      if (groups[cat] && groups[cat].length > 0) {
        const candidate = groups[cat].shift();
        const key = generateQuestionKey(candidate);
        if (!takenSet.has(key)) {
          selected.push(candidate);
          takenSet.add(key);
          anyTaken = true;
        }
      }
    }

    if (!anyTaken) break;
    idx++;
  }

  // 4) dopełnienie w razie braków
  if (selected.length < total) {
    const pool = shuffleArray(allQuestions);
    for (let i = 0; i < pool.length && selected.length < total; i++) {
      const cand = pool[i];
      const key = generateQuestionKey(cand);
      if (!takenSet.has(key)) {
        selected.push(cand);
        takenSet.add(key);
      }
    }
  }

  // 5) deduplikacja
  const unique = [];
  const seen = new Set();
  for (const p of selected) {
    const k = generateQuestionKey(p);
    if (!seen.has(k)) {
      unique.push(p);
      seen.add(k);
    }
    if (unique.length === total) break;
  }

  return unique;
}

function generateQuestionKey(q) {
  try {
    return `${(q.q || "").trim()}|${(q.options || []).join("||")}`;
  } catch (e) {
    return JSON.stringify(q);
  }
}


// ===================== //
//     START QUIZU        //
// ===================== //

function startQuiz() {
  selectedQuestions = selectBalancedQuestions(questions, 20);
  current = 0;
  score = 0;

  // TIMER
  timer = 0;
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer++;
    const el = document.getElementById("timeCounter");
    if (el) el.innerText = "Czas: " + timer + "s";
  }, 1000);

  loadQuestion();
}


// ===================== //
//     ŁADOWANIE PYTANIA //
// ===================== //

function loadQuestion() {
  const q = selectedQuestions[current];

  // Treść pytania
  document.getElementById("question").innerText = q.q;

  // Obrazek
  const imgBox = document.getElementById("imgBox");
  const qImg = document.getElementById("qImg");
  if (q.img) {
    imgBox.style.display = "block";
    qImg.src = q.img;
  } else {
    imgBox.style.display = "none";
  }

  // Opcje odpowiedzi
  const opts = document.getElementById("options");
  opts.innerHTML = "";
  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(btn, index);
    opts.appendChild(btn);
  });

  // Licznik pytań
  document.getElementById("questionCounter").innerText =
    `Pytanie: ${current + 1} / ${selectedQuestions.length}`;

  // Pasek postępu
  const progress = document.getElementById("progress");
  const total = selectedQuestions.length;
  const percentage = ((current + 1) / total) * 100;
  progress.style.width = percentage + "%";
}


// ===================== //
//   SPRAWDZANIE ODPOW.  //
// ===================== //

function checkAnswer(button, index) {
  const q = selectedQuestions[current];
  const buttons = document.querySelectorAll(".option");

  buttons.forEach(b => b.disabled = true);

  if (index === q.answer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    buttons[q.answer].classList.add("correct");
  }

  setTimeout(() => {
    current++;
    if (current < selectedQuestions.length) loadQuestion();
    else showSummary();
  }, 900);
}


// ===================== //
//     PODSUMOWANIE       //
// ===================== //

function showSummary() {
  clearInterval(timerInterval);
  timerInterval = null;

  const quizEl = document.getElementById("quiz");
  const total = selectedQuestions.length;

  quizEl.innerHTML = `
    <div class="summary-card">
      <h2 class="summary-title">Podsumowanie</h2>

      <div class="summary-body">
        <div class="summary-item">
          <div class="summary-label">Wynik</div>
          <div class="summary-value">${score} / ${total}</div>
        </div>

        <div class="summary-item">
          <div class="summary-label">Czas</div>
          <div class="summary-value">${timer} s</div>
        </div>
      </div>

      <div class="summary-actions">
        <button class="summary-btn summary-retry" onclick="location.reload()">Zagraj ponownie</button>
        <a href="index.html" class="summary-btn summary-home">Powrót na stronę główną</a>
      </div>
    </div>
  `;

  const progress = document.getElementById("progress");
  if (progress) progress.style.width = "100%";
}


// ===================== //
//      START PO ZAŁ.     //
// ===================== //

window.onload = startQuiz;