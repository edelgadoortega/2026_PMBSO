(function () {
  const data = SIM_DATA;
  const app = document.getElementById("app");
  const progress = document.getElementById("phaseProgress");
  const helpToggle = document.getElementById("helpToggle");
  const helpClose = document.getElementById("helpClose");
  const panel = document.getElementById("normativePanel");
  const normativeContent = document.getElementById("normativeContent");
  const toast = document.getElementById("toast");

  const defaultState = {
    screen: 0,
    phase1: {},
    phase2: { priorities: {}, strategy: "", roles: {} },
    phase3: { adjustments: {}, validation: {} },
    scores: { phase1: 0, phase2: 0, phase3: 0, validation: 0 },
    feedback: {}
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = localStorage.getItem(data.storageKey);
      return saved ? mergeState(defaultState, JSON.parse(saved)) : structuredClone(defaultState);
    } catch (error) {
      return structuredClone(defaultState);
    }
  }

  function mergeState(base, saved) {
    return {
      ...structuredClone(base),
      ...saved,
      phase1: { ...base.phase1, ...(saved.phase1 || {}) },
      phase2: {
        ...base.phase2,
        ...(saved.phase2 || {}),
        priorities: { ...(saved.phase2?.priorities || {}) },
        roles: { ...(saved.phase2?.roles || {}) }
      },
      phase3: {
        ...base.phase3,
        ...(saved.phase3 || {}),
        adjustments: { ...(saved.phase3?.adjustments || {}) },
        validation: { ...(saved.phase3?.validation || {}) }
      },
      scores: { ...base.scores, ...(saved.scores || {}) },
      feedback: { ...base.feedback, ...(saved.feedback || {}) }
    };
  }

  function saveState() {
    localStorage.setItem(data.storageKey, JSON.stringify(state));
  }

  function money(value) {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
      maximumFractionDigits: 0
    }).format(value).replace("PEN", "S/");
  }

  function totalYearOne() {
    return data.needs.reduce((sum, need) => sum + (need.amount2027 || 0), 0);
  }

  function finalNeeds() {
    return data.needs.filter((need) => need.finalAmountLabel !== null);
  }

  function finalTotal() {
    return finalNeeds().reduce((sum, need) => sum + need.finalAmount, 0);
  }

  function setScreen(screen) {
    state.screen = screen;
    saveState();
    render();
    app.focus();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderProgress() {
    progress.innerHTML = data.phases.map((phase, index) => {
      const className = index === state.screen ? "active" : index < state.screen ? "done" : "";
      return `<li class="${className}">${phase}</li>`;
    }).join("");
  }

  function renderNormative() {
    normativeContent.innerHTML = `<ol>${data.rules.map((rule) => `<li>${rule}</li>`).join("")}</ol>`;
  }

  function header(title, description) {
    return `
      <div class="section">
        <h2>${title}</h2>
        ${description ? `<p>${description}</p>` : ""}
      </div>
    `;
  }

  function renderHome() {
    app.innerHTML = `
      <div class="screen">
        <section class="hero">
          <div>
            <p class="eyebrow">Simulación educativa interactiva</p>
            <h2>Programa, prioriza y consolida el Cuadro Multianual de Necesidades</h2>
          </div>
          <p>Asume el rol de integrante del equipo de abastecimiento y toma decisiones sobre necesidades de bienes, servicios y obras conforme a las fases de la PMBSO.</p>
          <div class="grid">
            <div class="metric"><span>Periodo mínimo</span><strong>3 años</strong></div>
            <div class="metric"><span>Año 1</span><strong>Vinculante</strong></div>
            <div class="metric"><span>Años 2 y 3</span><strong>Referenciales</strong></div>
            <div class="metric"><span>Puntaje</span><strong>100 puntos</strong></div>
          </div>
          <div>
            <h3>Objetivos de aprendizaje</h3>
            <ul class="split-list">
              <li>Identificar necesidades válidas del área usuaria.</li>
              <li>Aplicar el orden de prelación para priorizar.</li>
              <li>Ajustar la programación ante cambios de APM y PIA.</li>
              <li>Consolidar un CMN final consistente y sustentado.</li>
            </ul>
          </div>
          <div class="btn-row">
            <button class="btn btn-primary" type="button" data-action="case">Iniciar simulación</button>
            <button class="btn btn-ghost" type="button" data-action="reset">Reiniciar avance</button>
          </div>
        </section>
      </div>
    `;
  }

  function renderCase() {
    app.innerHTML = `
      <div class="screen">
        ${header("Caso base", data.context)}
        <section class="section">
          <div class="grid">
            <div>
              <h3>Objetivos operativos</h3>
              <ul>${data.objectives.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
            <div>
              <h3>Áreas usuarias</h3>
              <ul>${data.userAreas.map((area) => `<li>${area}</li>`).join("")}</ul>
            </div>
          </div>
        </section>
        <section class="section">
          <h3>Datos presupuestales</h3>
          <div class="metric-grid">
            <div class="metric"><span>APM 2027</span><strong>${money(data.budgets.apm2027)}</strong></div>
            <div class="metric"><span>APM 2028</span><strong>${money(data.budgets.apm2028)}</strong></div>
            <div class="metric"><span>APM 2029</span><strong>${money(data.budgets.apm2029)}</strong></div>
            <div class="metric"><span>PIA 2027 final</span><strong>${money(data.budgets.pia2027)}</strong></div>
          </div>
        </section>
        <div class="btn-row">
          <button class="btn btn-ghost" type="button" data-action="home">Volver</button>
          <button class="btn btn-primary" type="button" data-action="phase1">Continuar a Fase 1</button>
        </div>
      </div>
    `;
  }

  function renderNeedCard(need, field, options, selected, feedback) {
    const feedbackHtml = feedback ? `<div class="feedback ${feedback.status}">${feedback.text}</div>` : "";
    return `
      <article class="need-card" data-need="${need.id}">
        <div class="need-head">
          <div>
            <h3>${need.name}</h3>
            <p class="muted">${need.area}</p>
          </div>
          <span class="badge">${money(need.amount2027)}</span>
        </div>
        <p>${need.note}</p>
        <div class="need-meta">
          <span class="badge">${need.type}</span>
          <span class="badge">Año 1: ${need.years[0] ? "Sí" : "No"}</span>
          <span class="badge">Año 2: ${need.years[1] ? "Sí" : "No"}</span>
          <span class="badge">Año 3: ${need.years[2] ? "Sí" : "No"}</span>
          <span class="badge">Prioridad esperada: ${need.expectedPriority}</span>
        </div>
        <div class="control-row">
          <label>${field.label}
            <select data-field="${field.name}" data-id="${need.id}">
              <option value="">Selecciona una opción</option>
              ${options.map((option) => `<option value="${option}" ${selected === option ? "selected" : ""}>${option}</option>`).join("")}
            </select>
          </label>
          <button class="btn btn-ghost" type="button" data-action="${field.validateAction}" data-id="${need.id}">Validar</button>
        </div>
        ${feedbackHtml}
      </article>
    `;
  }

  function renderPhase1() {
    const stats = phase1Stats();
    app.innerHTML = `
      <div class="screen">
        ${header("Fase 1: Identificación", "Selecciona la decisión correspondiente para cada necesidad. Recibirás retroalimentación inmediata y podrás corregir antes de avanzar.")}
        <section class="summary-bar">
          <div class="metric-grid">
            <div class="metric"><span>Correctas</span><strong>${stats.correctas}</strong></div>
            <div class="metric"><span>Registradas</span><strong>${stats.registradas}</strong></div>
            <div class="metric"><span>Observadas</span><strong>${stats.observadas}</strong></div>
            <div class="metric"><span>Con subsanación</span><strong>${stats.subsanacion}</strong></div>
          </div>
        </section>
        <section class="card-list">
          ${data.needs.map((need) => renderNeedCard(
            need,
            { label: "Decisión de identificación", name: "phase1", validateAction: "validatePhase1" },
            data.phase1Options,
            state.phase1[need.id],
            state.feedback[`phase1-${need.id}`]
          )).join("")}
        </section>
        <div class="btn-row">
          <button class="btn btn-ghost" type="button" data-action="case">Volver al caso</button>
          <button class="btn btn-primary" type="button" data-action="toPhase2">Continuar a Fase 2</button>
        </div>
      </div>
    `;
  }

  function phase1Stats() {
    let correctas = 0;
    let registradas = 0;
    let observadas = 0;
    let subsanacion = 0;
    data.needs.forEach((need) => {
      const answer = state.phase1[need.id];
      if (!answer) return;
      if (need.phase1Correct.includes(answer)) correctas += 1;
      if (answer.includes("Registrar")) registradas += 1;
      if (answer.includes("Observar")) observadas += 1;
      if (answer.includes("subsanación")) subsanacion += 1;
    });
    return { correctas, registradas, observadas, subsanacion };
  }

  function validatePhase1(id) {
    const need = data.needs.find((item) => item.id === id);
    const answer = state.phase1[id];
    if (!answer) return showToast("Selecciona una decisión antes de validar.");
    let status = "incorrect";
    let text = `Incorrecto. Revisa el sustento: ${need.note}`;
    if (need.phase1Correct.includes(answer)) {
      status = "correct";
      text = "Correcto. La decisión está alineada con la identificación esperada.";
    } else if (need.phase1Partial.includes(answer)) {
      status = "partial";
      text = `Parcialmente correcto. La mejor decisión esperada es: ${need.phase1Correct.join(" o ")}.`;
    }
    state.feedback[`phase1-${id}`] = { status, text };
    calculateScores();
    saveState();
    renderPhase1();
  }

  function renderPhase2() {
    const total = totalYearOne();
    const difference = data.budgets.apm2027 - total;
    app.innerHTML = `
      <div class="screen">
        ${header("Fase 2: Clasificación y Priorización", "Clasifica las necesidades, elige una estrategia de ajuste y responde el evento de reducción de APM.")}
        <section class="summary-bar">
          <div class="metric-grid">
            <div class="metric"><span>Total necesidades año 1</span><strong>${money(total)}</strong></div>
            <div class="metric"><span>APM vigente 2027</span><strong>${money(data.budgets.apm2027)}</strong></div>
            <div class="metric"><span>Diferencia</span><strong>${money(difference)}</strong></div>
            <div class="metric"><span>APM modificada</span><strong>${money(data.budgets.apm2027Adjusted)}</strong></div>
          </div>
          ${difference < 0 ? `<p class="warning-text">Advertencia: las necesidades del año 1 superan la APM vigente.</p>` : ""}
        </section>
        <section class="section">
          <h3>Orden de prelación</h3>
          <ol>
            <li>Servicios básicos.</li>
            <li>Obligaciones financieras derivadas de contratos vigentes.</li>
            <li>Previsiones presupuestarias.</li>
            <li>Necesidades para servicios públicos estratégicos o priorizados.</li>
            <li>Otras necesidades identificadas por las áreas usuarias.</li>
          </ol>
        </section>
        <section class="card-list">
          ${data.needs.map((need) => renderNeedCard(
            need,
            { label: "Clasificación de prioridad", name: "priority", validateAction: "validatePriority" },
            data.priorityOptions,
            state.phase2.priorities[need.id],
            state.feedback[`priority-${need.id}`]
          )).join("")}
        </section>
        <section class="section">
          <h3>Estrategia de ajuste</h3>
          <div class="radio-stack">
            ${data.strategyOptions.map((option) => `
              <label class="radio-option">
                <input type="radio" name="strategy" value="${option.id}" ${state.phase2.strategy === option.id ? "checked" : ""}>
                <span><strong>${option.id}.</strong> ${option.text}</span>
              </label>
            `).join("")}
          </div>
          ${state.feedback.strategy ? `<div class="feedback ${state.feedback.strategy.status}">${state.feedback.strategy.text}</div>` : ""}
          <p class="warning-text">Evento: La Oficina de Planeamiento y Presupuesto comunica que la APM 2027 se reduce de ${money(data.budgets.apm2027)} a ${money(data.budgets.apm2027Adjusted)}.</p>
        </section>
        <section class="section">
          <h3>Roles ante la modificación de APM</h3>
          <div class="grid">
            ${data.apmRoles.map((role) => `
              <label>${role.question}
                <select data-field="role" data-id="${role.id}">
                  <option value="">Selecciona una opción</option>
                  ${role.options.map((option) => `<option value="${option}" ${state.phase2.roles[role.id] === option ? "selected" : ""}>${option}</option>`).join("")}
                </select>
              </label>
            `).join("")}
          </div>
          ${state.feedback.roles ? `<div class="feedback ${state.feedback.roles.status}">${state.feedback.roles.text}</div>` : ""}
          <div class="btn-row">
            <button class="btn btn-ghost" type="button" data-action="validatePhase2">Validar fase 2</button>
          </div>
        </section>
        <div class="btn-row">
          <button class="btn btn-ghost" type="button" data-action="phase1">Volver a Fase 1</button>
          <button class="btn btn-primary" type="button" data-action="toPhase3">Continuar a Fase 3</button>
        </div>
      </div>
    `;
  }

  function validatePriority(id) {
    const need = data.needs.find((item) => item.id === id);
    const answer = state.phase2.priorities[id];
    if (!answer) return showToast("Selecciona una clasificación antes de validar.");
    const correct = answer === need.priorityCategory;
    state.feedback[`priority-${id}`] = {
      status: correct ? "correct" : "incorrect",
      text: correct ? "Correcto. La clasificación respeta el orden de prelación." : `Incorrecto. Clasificación esperada: ${need.priorityCategory}.`
    };
    calculateScores();
    saveState();
    renderPhase2();
  }

  function validatePhase2() {
    const missingPriorities = data.needs.some((need) => !state.phase2.priorities[need.id]);
    const missingRoles = data.apmRoles.some((role) => !state.phase2.roles[role.id]);
    if (missingPriorities || !state.phase2.strategy || missingRoles) {
      return showToast("Completa clasificaciones, estrategia y roles antes de validar la fase.");
    }
    const strategy = data.strategyOptions.find((item) => item.id === state.phase2.strategy);
    state.feedback.strategy = strategy.correct
      ? { status: "correct", text: "Correcto. La estrategia protege lo crítico y reformula lo no crítico." }
      : { status: "incorrect", text: "Incorrecto. La alternativa C es la que aplica mejor la prelación y la restricción presupuestal." };
    const correctRoles = data.apmRoles.filter((role) => state.phase2.roles[role.id] === role.answer).length;
    state.feedback.roles = {
      status: correctRoles === data.apmRoles.length ? "correct" : correctRoles > 0 ? "partial" : "incorrect",
      text: `Roles correctos: ${correctRoles} de ${data.apmRoles.length}.`
    };
    calculateScores();
    saveState();
    renderPhase2();
  }

  function renderPhase3() {
    const total = finalTotal();
    const difference = data.budgets.pia2027 - total;
    app.innerHTML = `
      <div class="screen">
        ${header("Fase 3: Consolidación y Aprobación", "Ajusta la programación final con el PIA aprobado e información adicional de almacén, bienes patrimoniales y entregas pendientes.")}
        <section class="summary-bar">
          <div class="metric-grid">
            <div class="metric"><span>PIA aprobado 2027</span><strong>${money(data.budgets.pia2027)}</strong></div>
            <div class="metric"><span>Total CMN sugerido</span><strong>${money(total)}</strong></div>
            <div class="metric"><span>Diferencia PIA - CMN</span><strong>${money(difference)}</strong></div>
            <div class="metric"><span>Resultado</span><strong>${difference >= 0 ? "No supera el PIA" : "Supera el PIA"}</strong></div>
          </div>
          <p class="${difference >= 0 ? "success-text" : "warning-text"}">Resultado: el CMN final ${difference >= 0 ? "no supera" : "supera"} el PIA aprobado.</p>
        </section>
        <section class="section">
          <h3>Información adicional para el ajuste final</h3>
          <ul>
            <li>Existen 20 laptops operativas sin asignar en almacén.</li>
            <li>Hay 50 contenedores en almacén.</li>
            <li>Existe contrato vigente con entrega pendiente de 2 camionetas.</li>
          </ul>
        </section>
        <section class="card-list">
          ${data.needs.map((need) => renderNeedCard(
            need,
            { label: "Ajuste final", name: "final", validateAction: "validateFinal" },
            data.finalOptions,
            state.phase3.adjustments[need.id],
            state.feedback[`final-${need.id}`]
          )).join("")}
        </section>
        <section class="section">
          <h3>CMN final sugerido</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Necesidad final</th><th>Monto 2027</th></tr></thead>
              <tbody>
                ${finalNeeds().map((need) => `<tr><td>${need.finalAmountLabel}</td><td>${money(need.finalAmount)}</td></tr>`).join("")}
                <tr><th>Total CMN año 1</th><th>${money(total)}</th></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section class="section">
          <h3>Preguntas de validación</h3>
          <div class="grid">
            ${data.validationQuestions.map((item) => `
              <label>${item.question}
                <select data-field="validation" data-id="${item.id}">
                  <option value="">Selecciona una respuesta</option>
                  ${item.options.map((option) => `<option value="${option}" ${state.phase3.validation[item.id] === option ? "selected" : ""}>${option}</option>`).join("")}
                </select>
              </label>
            `).join("")}
          </div>
          ${state.feedback.validation ? `<div class="feedback ${state.feedback.validation.status}">${state.feedback.validation.text}</div>` : ""}
          <div class="btn-row">
            <button class="btn btn-ghost" type="button" data-action="validateValidation">Validar preguntas</button>
          </div>
        </section>
        <div class="btn-row">
          <button class="btn btn-ghost" type="button" data-action="phase2">Volver a Fase 2</button>
          <button class="btn btn-primary" type="button" data-action="results">Ver resultados</button>
        </div>
      </div>
    `;
  }

  function validateFinal(id) {
    const need = data.needs.find((item) => item.id === id);
    const answer = state.phase3.adjustments[id];
    if (!answer) return showToast("Selecciona un ajuste antes de validar.");
    const correct = need.finalCorrect.includes(answer);
    state.feedback[`final-${id}`] = {
      status: correct ? "correct" : "incorrect",
      text: correct ? "Correcto. El ajuste considera PIA e información de almacén/contratos." : `Revisa el ajuste. Se esperaba: ${need.finalCorrect.join(" o ")}.`
    };
    calculateScores();
    saveState();
    renderPhase3();
  }

  function validateValidation() {
    const missing = data.validationQuestions.some((item) => !state.phase3.validation[item.id]);
    if (missing) return showToast("Completa todas las preguntas de validación.");
    const correct = data.validationQuestions.filter((item) => state.phase3.validation[item.id] === item.answer).length;
    state.feedback.validation = {
      status: correct === data.validationQuestions.length ? "correct" : correct > 0 ? "partial" : "incorrect",
      text: `Preguntas correctas: ${correct} de ${data.validationQuestions.length}.`
    };
    calculateScores();
    saveState();
    renderPhase3();
  }

  function calculateScores() {
    const p1Raw = data.needs.reduce((sum, need) => {
      const answer = state.phase1[need.id];
      if (need.phase1Correct.includes(answer)) return sum + 1;
      if (need.phase1Partial.includes(answer)) return sum + 0.5;
      return sum;
    }, 0);
    state.scores.phase1 = Math.round((p1Raw / data.needs.length) * 30);

    const classRaw = data.needs.filter((need) => state.phase2.priorities[need.id] === need.priorityCategory).length;
    const strategyScore = data.strategyOptions.find((item) => item.id === state.phase2.strategy)?.correct ? 7 : 0;
    const roleScore = data.apmRoles.filter((role) => state.phase2.roles[role.id] === role.answer).length / data.apmRoles.length * 10;
    state.scores.phase2 = Math.round((classRaw / data.needs.length) * 18 + strategyScore + roleScore);

    const finalRaw = data.needs.filter((need) => need.finalCorrect.includes(state.phase3.adjustments[need.id])).length;
    state.scores.phase3 = Math.round((finalRaw / data.needs.length) * 25);

    const validationRaw = data.validationQuestions.filter((item) => state.phase3.validation[item.id] === item.answer).length;
    state.scores.validation = Math.round((validationRaw / data.validationQuestions.length) * 10);
  }

  function totalScore() {
    calculateScores();
    return Object.values(state.scores).reduce((sum, value) => sum + value, 0);
  }

  function level(score) {
    if (score >= 90) return ["Excelente", "Dominas el flujo de la PMBSO y aplicas con solvencia prelación, APM, PIA y responsabilidades."];
    if (score >= 75) return ["Bueno", "Tienes una base sólida. Revisa los casos parcialmente correctos para afinar sustento y oportunidad."];
    if (score >= 60) return ["En proceso", "Reconoces varias reglas clave, pero necesitas reforzar clasificación, ajustes y roles por fase."];
    return ["Reforzar", "Conviene repasar la ayuda normativa y repetir la simulación con foco en prelación y consistencia presupuestal."];
  }

  function renderResults() {
    const score = totalScore();
    const [name, message] = level(score);
    const stats = phase1Stats();
    app.innerHTML = `
      <div class="screen">
        <section class="hero">
          <p class="eyebrow">Resultado final</p>
          <h2>${score} / 100 puntos</h2>
          <div class="feedback-box ${score >= 75 ? "correct" : score >= 60 ? "partial" : "incorrect"}">
            <strong>Nivel de desempeño: ${name}.</strong> ${message}
          </div>
          <div class="metric-grid">
            <div class="metric"><span>Fase 1</span><strong>${state.scores.phase1}/30</strong></div>
            <div class="metric"><span>Fase 2</span><strong>${state.scores.phase2}/35</strong></div>
            <div class="metric"><span>Fase 3</span><strong>${state.scores.phase3}/25</strong></div>
            <div class="metric"><span>Preguntas finales</span><strong>${state.scores.validation}/10</strong></div>
          </div>
        </section>
        <section class="section">
          <h3>Resumen de decisiones</h3>
          <div class="metric-grid">
            <div class="metric"><span>Decisiones correctas Fase 1</span><strong>${stats.correctas}</strong></div>
            <div class="metric"><span>Necesidades registradas</span><strong>${stats.registradas}</strong></div>
            <div class="metric"><span>Necesidades observadas</span><strong>${stats.observadas}</strong></div>
            <div class="metric"><span>Total CMN final</span><strong>${money(finalTotal())}</strong></div>
          </div>
        </section>
        <section class="section">
          <h3>Consistencia presupuestal</h3>
          <p>El CMN final sugerido asciende a <strong>${money(finalTotal())}</strong> y se compara con el PIA aprobado de <strong>${money(data.budgets.pia2027)}</strong>.</p>
          <p class="success-text">Resultado: el CMN final no supera el PIA aprobado.</p>
        </section>
        <div class="btn-row">
          <button class="btn btn-primary" type="button" data-action="downloadJson">Descargar resultados JSON</button>
          <button class="btn btn-ghost" type="button" data-action="downloadTxt">Descargar resultados TXT</button>
          <button class="btn btn-danger" type="button" data-action="reset">Reiniciar simulación</button>
        </div>
      </div>
    `;
  }

  function ensureAnsweredPhase1() {
    return data.needs.every((need) => state.phase1[need.id]);
  }

  function ensureAnsweredPhase2() {
    return data.needs.every((need) => state.phase2.priorities[need.id])
      && state.phase2.strategy
      && data.apmRoles.every((role) => state.phase2.roles[role.id]);
  }

  function ensureAnsweredPhase3() {
    return data.needs.every((need) => state.phase3.adjustments[need.id])
      && data.validationQuestions.every((item) => state.phase3.validation[item.id]);
  }

  function resultPayload() {
    calculateScores();
    const score = totalScore();
    const [performance, feedback] = level(score);
    return {
      entidad: data.entity,
      periodo: data.period,
      puntaje: score,
      desempeno: performance,
      retroalimentacion: feedback,
      puntajesPorBloque: state.scores,
      totalNecesidadesAno1: totalYearOne(),
      apm2027: data.budgets.apm2027,
      apm2027Ajustada: data.budgets.apm2027Adjusted,
      pia2027: data.budgets.pia2027,
      totalCmnFinal: finalTotal(),
      respuestas: {
        fase1: state.phase1,
        fase2: state.phase2,
        fase3: state.phase3
      }
    };
  }

  function download(format) {
    const payload = resultPayload();
    const content = format === "json"
      ? JSON.stringify(payload, null, 2)
      : [
        `Simulador PMBSO - ${payload.entidad}`,
        `Periodo: ${payload.periodo}`,
        `Puntaje: ${payload.puntaje}/100`,
        `Nivel: ${payload.desempeno}`,
        `Retroalimentación: ${payload.retroalimentacion}`,
        `Total necesidades año 1: ${money(payload.totalNecesidadesAno1)}`,
        `APM 2027 ajustada: ${money(payload.apm2027Ajustada)}`,
        `PIA 2027: ${money(payload.pia2027)}`,
        `Total CMN final: ${money(payload.totalCmnFinal)}`
      ].join("\n");
    const blob = new Blob([content], { type: format === "json" ? "application/json" : "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `resultados-pmbso.${format}`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function reset() {
    if (!confirm("¿Deseas reiniciar la simulación y borrar el avance guardado?")) return;
    localStorage.removeItem(data.storageKey);
    state = structuredClone(defaultState);
    render();
  }

  function render() {
    renderProgress();
    renderNormative();
    const screens = [renderHome, renderCase, renderPhase1, renderPhase2, renderPhase3, renderResults];
    screens[state.screen]();
  }

  document.addEventListener("change", (event) => {
    const target = event.target;
    const id = target.dataset.id;
    const field = target.dataset.field;
    if (!field) return;
    if (field === "phase1") state.phase1[id] = target.value;
    if (field === "priority") state.phase2.priorities[id] = target.value;
    if (field === "role") state.phase2.roles[id] = target.value;
    if (field === "final") state.phase3.adjustments[id] = target.value;
    if (field === "validation") state.phase3.validation[id] = target.value;
    saveState();
  });

  document.addEventListener("change", (event) => {
    if (event.target.name === "strategy") {
      state.phase2.strategy = event.target.value;
      saveState();
    }
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    if (!action) return;
    const actions = {
      home: () => setScreen(0),
      case: () => setScreen(1),
      phase1: () => setScreen(2),
      phase2: () => setScreen(3),
      phase3: () => setScreen(4),
      results: () => {
        if (!ensureAnsweredPhase3()) return showToast("Completa la Fase 3 y las preguntas antes de ver resultados.");
        setScreen(5);
      },
      toPhase2: () => {
        if (!ensureAnsweredPhase1()) return showToast("Responde todas las necesidades de la Fase 1 antes de avanzar.");
        calculateScores();
        setScreen(3);
      },
      toPhase3: () => {
        if (!ensureAnsweredPhase2()) return showToast("Completa clasificaciones, estrategia y roles antes de avanzar.");
        calculateScores();
        setScreen(4);
      },
      validatePhase1: () => validatePhase1(id),
      validatePriority: () => validatePriority(id),
      validatePhase2,
      validateFinal: () => validateFinal(id),
      validateValidation,
      downloadJson: () => download("json"),
      downloadTxt: () => download("txt"),
      reset
    };
    actions[action]?.();
  });

  helpToggle.addEventListener("click", () => {
    panel.classList.toggle("open");
    const open = panel.classList.contains("open");
    helpToggle.setAttribute("aria-expanded", String(open));
  });

  helpClose.addEventListener("click", () => {
    panel.classList.remove("open");
    helpToggle.setAttribute("aria-expanded", "false");
  });

  render();
})();
