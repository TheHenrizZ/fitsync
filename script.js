let workouts =
  Number(localStorage.getItem("workouts")) || 0;

let treinoAtual =
  localStorage.getItem("treinoAtual") || "A";

let completedExercises =
  JSON.parse(
    localStorage.getItem("completedExercises")
  ) || {};

let exerciseWeights =
  JSON.parse(
    localStorage.getItem("exerciseWeights")
  ) || {};

let completedSets =
  JSON.parse(
    localStorage.getItem("completedSets")
  ) || {};

let timer = 60;

let interval = null;

function saveData() {

  localStorage.setItem(
    "workouts",
    workouts
  );

  localStorage.setItem(
    "treinoAtual",
    treinoAtual
  );

  localStorage.setItem(
    "completedExercises",
    JSON.stringify(completedExercises)
  );

  localStorage.setItem(
    "exerciseWeights",
    JSON.stringify(exerciseWeights)
  );

  localStorage.setItem(
    "completedSets",
    JSON.stringify(completedSets)
  );

}

function renderExercises() {

  const list =
    document.getElementById("exerciseList");

  list.innerHTML = "";

  treinos[treinoAtual].forEach((exercicio, index) => {

    const completed =
      completedExercises[
        `${treinoAtual}-${index}`
      ];

    const weightKey =
      `${treinoAtual}-${index}`;

    const savedWeight =
      exerciseWeights[weightKey] || "";

    const card =
      document.createElement("div");

    card.classList.add("exercise");

    if (completed) {
      card.classList.add("done");
    }

    card.innerHTML = `

      <div class="exercise-top">

        <div>

          <h3>${exercicio.nome}</h3>

          <p>${exercicio.series}</p>

          <small>
            Músculo:
            ${exercicio.musculo}
          </small>

        </div>

        <button
          class="exercise-btn"
          onclick="
            toggleExercise(
              '${treinoAtual}',
              ${index}
            )
          "
        >

          ${completed ? "✔" : "○"}

        </button>

      </div>
      <div class="exercise-image">

  <img
    src="${exercicio.imagem}"
    alt="${exercicio.nome}"
  />

</div>

      <div class="sets">

        ${renderSets(
          treinoAtual,
          index,
          exercicio.series
        )}

      </div>

      <div class="weight-area">

        <input
          type="number"
          placeholder="Peso (kg)"
          value="${savedWeight}"

          onchange="
            saveWeight(
              '${weightKey}',
              this.value
            )
          "
        />

      </div>

      <div class="alternatives">

        <span>Alternativas:</span>

        <ul>

          ${exercicio.alternativas
            .map(alternativa =>
              `<li>${alternativa}</li>`
            )
            .join("")}

        </ul>

      </div>

    `;

    list.appendChild(card);

  });

}

function renderSets(
  treino,
  exerciseIndex,
  seriesText
) {

  const totalSets =
    parseInt(seriesText);

  let html = "";

  for (
    let set = 1;
    set <= totalSets;
    set++
  ) {

    const key =
      `${treino}-${exerciseIndex}-${set}`;

    const done =
      completedSets[key];

    html += `

      <button
        class="
          set-btn
          ${done ? "set-done" : ""}
        "

        onclick="
          toggleSet('${key}')
        "
      >

        ${done ? "✔" : set}

      </button>

    `;

  }

  return html;

}

function toggleSet(key) {

  completedSets[key] =
    !completedSets[key];

  saveData();

  renderExercises();

}

function toggleExercise(
  treino,
  index
) {

  const key =
    `${treino}-${index}`;

  completedExercises[key] =
    !completedExercises[key];

  saveData();

  renderExercises();

}

function saveWeight(
  key,
  value
) {

  exerciseWeights[key] =
    value;

  saveData();

}

function changeWorkout(letra) {

  treinoAtual = letra;

  saveData();

  renderExercises();

}

function finishWorkout() {

  workouts++;

  updateProgress();

  saveData();

}

function updateProgress() {

  const progress =
    Math.min(workouts * 10, 100);

  document.getElementById(
    "progressFill"
  ).style.width =
    progress + "%";

  document.getElementById(
    "progressText"
  ).innerText =
    workouts +
    " treinos concluídos";

}

function updateTimer() {

  document.getElementById(
    "timer"
  ).innerText = timer;

}

function startTimer() {

  if (interval) return;

  interval = setInterval(() => {

    timer--;

    updateTimer();

    if (timer <= 0) {

      clearInterval(interval);

      interval = null;

      document.getElementById(
        "timer"
      ).innerText = "✔";

    }

  }, 1000);

}

function resetTimer() {

  clearInterval(interval);

  interval = null;

  timer = 60;

  updateTimer();

}

renderExercises();
updateProgress();
updateTimer();if ("serviceWorker" in navigator) {

  navigator.serviceWorker
    .register("service-worker.js")

    .then(() => {

      console.log(
        "Offline ativado"
      );

    });

}