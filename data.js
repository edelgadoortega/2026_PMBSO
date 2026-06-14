const SIM_DATA = {
  storageKey: "pmbso-santa-esperanza-v1",
  phases: [
    "Inicio",
    "Caso",
    "Fase 1",
    "Fase 2",
    "Fase 3",
    "Resultados"
  ],
  entity: "Municipalidad Distrital de Santa Esperanza",
  period: "PMBSO 2027-2029",
  context: "La Municipalidad Distrital de Santa Esperanza presta servicios públicos locales vinculados a limpieza pública, seguridad ciudadana, mantenimiento de parques, atención administrativa al ciudadano y ejecución de pequeñas inversiones urbanas.",
  objectives: [
    "OO1: Mejorar la prestación del servicio de limpieza pública.",
    "OO2: Fortalecer la seguridad ciudadana en zonas críticas del distrito.",
    "OO3: Mantener operativos los parques, jardines y espacios públicos.",
    "OO4: Mejorar la atención administrativa al ciudadano.",
    "OO5: Ejecutar inversiones urbanas priorizadas."
  ],
  userAreas: [
    "Gerencia de Servicios Públicos",
    "Subgerencia de Seguridad Ciudadana",
    "Oficina de Tecnologías de la Información",
    "Gerencia de Desarrollo Urbano",
    "Oficina de Administración",
    "Oficina de Abastecimiento",
    "Oficina de Planeamiento y Presupuesto"
  ],
  budgets: {
    apm2027: 5000000,
    apm2028: 5300000,
    apm2029: 5600000,
    apm2027Adjusted: 4800000,
    pia2027: 4650000
  },
  phase1Options: [
    "Registrar",
    "Registrar con subsanación",
    "Registrar vía área técnica estratégica",
    "Registrar coordinando con UEI",
    "Observar / pedir sustento adicional",
    "Observar / reformular",
    "Diferir",
    "Excluir"
  ],
  priorityOptions: [
    "Prioridad 1: Servicios básicos",
    "Prioridad 2: Contratos vigentes",
    "Prioridad 3: Previsiones presupuestarias",
    "Prioridad 4: Servicios públicos estratégicos o priorizados",
    "Prioridad 5: Otras necesidades"
  ],
  finalOptions: ["Mantener", "Reducir", "Reformular", "Diferir", "Excluir"],
  needs: [
    {
      id: "energia",
      area: "Oficina de Administración",
      name: "Servicio de energía eléctrica de locales municipales",
      type: "Servicio básico",
      years: [true, true, true],
      amount2027: 420000,
      note: "Servicio indispensable.",
      phase1Correct: ["Registrar"],
      phase1Partial: [],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 1: Servicios básicos",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Energía eléctrica",
      finalAmount: 420000
    },
    {
      id: "agua",
      area: "Oficina de Administración",
      name: "Servicio de agua potable y alcantarillado",
      type: "Servicio básico",
      years: [true, true, true],
      amount2027: 95000,
      note: "Servicio indispensable.",
      phase1Correct: ["Registrar"],
      phase1Partial: [],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 1: Servicios básicos",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Agua potable",
      finalAmount: 95000
    },
    {
      id: "internet",
      area: "Oficina de Administración",
      name: "Servicio de internet institucional",
      type: "Servicio básico / soporte",
      years: [true, true, true],
      amount2027: 180000,
      note: "Vinculado a atención ciudadana.",
      phase1Correct: ["Registrar con subsanación"],
      phase1Partial: ["Registrar"],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 1: Servicios básicos",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Internet institucional",
      finalAmount: 180000
    },
    {
      id: "residuos",
      area: "Gerencia de Servicios Públicos",
      name: "Servicio de recolección y transporte de residuos sólidos",
      type: "Servicio público estratégico",
      years: [true, true, true],
      amount2027: 1250000,
      note: "Servicio esencial al ciudadano.",
      phase1Correct: ["Registrar"],
      phase1Partial: [],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 4: Servicios públicos estratégicos o priorizados",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Recolección de residuos sólidos",
      finalAmount: 1250000
    },
    {
      id: "contenedores",
      area: "Gerencia de Servicios Públicos",
      name: "Adquisición de contenedores para residuos sólidos",
      type: "Bien",
      years: [true, true, false],
      amount2027: 350000,
      note: "Se requiere validar cantidad y zonas.",
      phase1Correct: ["Registrar con subsanación"],
      phase1Partial: ["Registrar"],
      expectedPriority: "Media",
      priorityCategory: "Prioridad 5: Otras necesidades",
      finalCorrect: ["Reducir"],
      finalAmountLabel: "Contenedores ajustados por stock",
      finalAmount: 220000
    },
    {
      id: "camaras",
      area: "Subgerencia de Seguridad Ciudadana",
      name: "Servicio de mantenimiento preventivo de cámaras de videovigilancia",
      type: "Servicio",
      years: [true, true, true],
      amount2027: 280000,
      note: "Mantiene operativo sistema existente.",
      phase1Correct: ["Registrar"],
      phase1Partial: [],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 4: Servicios públicos estratégicos o priorizados",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Mantenimiento de cámaras",
      finalAmount: 280000
    },
    {
      id: "camionetas",
      area: "Subgerencia de Seguridad Ciudadana",
      name: "Adquisición de 4 camionetas para patrullaje",
      type: "Bien",
      years: [true, false, false],
      amount2027: 720000,
      note: "No precisa disponibilidad presupuestal.",
      phase1Correct: ["Observar / pedir sustento adicional"],
      phase1Partial: ["Registrar con subsanación"],
      expectedPriority: "Media",
      priorityCategory: "Prioridad 5: Otras necesidades",
      finalCorrect: ["Reducir", "Diferir"],
      finalAmountLabel: "Camionetas ajustadas por contrato vigente",
      finalAmount: 360000
    },
    {
      id: "servidores",
      area: "Oficina de TI",
      name: "Servicio de mantenimiento de servidores y red institucional",
      type: "Servicio técnico",
      years: [true, true, true],
      amount2027: 210000,
      note: "Puede canalizarse por área técnica estratégica.",
      phase1Correct: ["Registrar vía área técnica estratégica"],
      phase1Partial: ["Registrar"],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 3: Previsiones presupuestarias",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Mantenimiento de servidores",
      finalAmount: 210000
    },
    {
      id: "laptops",
      area: "Oficina de TI",
      name: "Renovación total de laptops para todas las oficinas",
      type: "Bien",
      years: [true, true, true],
      amount2027: 600000,
      note: "No distingue reposición crítica de renovación general.",
      phase1Correct: ["Observar / reformular"],
      phase1Partial: ["Observar / pedir sustento adicional"],
      expectedPriority: "Baja",
      priorityCategory: "Prioridad 5: Otras necesidades",
      finalCorrect: ["Reformular"],
      finalAmountLabel: "Reposición crítica de laptops",
      finalAmount: 250000
    },
    {
      id: "expediente",
      area: "Gerencia de Desarrollo Urbano",
      name: "Elaboración de expediente técnico para mejoramiento de pistas y veredas",
      type: "Servicio de inversión",
      years: [true, false, false],
      amount2027: 450000,
      note: "Vinculado a inversión priorizada.",
      phase1Correct: ["Registrar coordinando con UEI"],
      phase1Partial: ["Registrar"],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 4: Servicios públicos estratégicos o priorizados",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Expediente técnico pistas y veredas",
      finalAmount: 450000
    },
    {
      id: "obra",
      area: "Gerencia de Desarrollo Urbano",
      name: "Ejecución de obra: mejoramiento de pistas y veredas",
      type: "Obra",
      years: [false, true, true],
      amount2027: 0,
      note: "Debe programarse según fase de inversión.",
      phase1Correct: ["Diferir"],
      phase1Partial: ["Registrar coordinando con UEI"],
      expectedPriority: "Media",
      priorityCategory: "Prioridad 5: Otras necesidades",
      finalCorrect: ["Diferir"],
      finalAmountLabel: null,
      finalAmount: null
    },
    {
      id: "parques",
      area: "Gerencia de Servicios Públicos",
      name: "Servicio de mantenimiento de parques y jardines",
      type: "Servicio público",
      years: [true, true, true],
      amount2027: 530000,
      note: "Servicio recurrente.",
      phase1Correct: ["Registrar"],
      phase1Partial: [],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 4: Servicios públicos estratégicos o priorizados",
      finalCorrect: ["Mantener", "Reducir"],
      finalAmountLabel: "Mantenimiento de parques y jardines",
      finalAmount: 530000
    },
    {
      id: "mobiliario",
      area: "Oficina de Administración",
      name: "Renovación de mobiliario de gerencia municipal",
      type: "Bien",
      years: [true, false, false],
      amount2027: 160000,
      note: "No es crítico.",
      phase1Correct: ["Registrar con subsanación", "Observar / pedir sustento adicional"],
      phase1Partial: ["Registrar"],
      expectedPriority: "Baja",
      priorityCategory: "Prioridad 5: Otras necesidades",
      finalCorrect: ["Diferir"],
      finalAmountLabel: "Mobiliario gerencial",
      finalAmount: 0
    },
    {
      id: "contrato-limpieza",
      area: "Oficina de Administración",
      name: "Pago pendiente por contrato vigente de limpieza de locales",
      type: "Contrato vigente",
      years: [true, false, false],
      amount2027: 240000,
      note: "Obligación financiera vigente.",
      phase1Correct: ["Registrar"],
      phase1Partial: [],
      expectedPriority: "Alta",
      priorityCategory: "Prioridad 2: Contratos vigentes",
      finalCorrect: ["Mantener"],
      finalAmountLabel: "Pago pendiente contrato limpieza",
      finalAmount: 240000
    },
    {
      id: "aniversario",
      area: "Gerencia Municipal",
      name: "Evento institucional por aniversario distrital",
      type: "Servicio",
      years: [true, false, false],
      amount2027: 130000,
      note: "Necesidad discrecional.",
      phase1Correct: ["Excluir"],
      phase1Partial: ["Registrar con subsanación", "Observar / pedir sustento adicional"],
      expectedPriority: "Baja",
      priorityCategory: "Prioridad 5: Otras necesidades",
      finalCorrect: ["Excluir"],
      finalAmountLabel: "Evento aniversario",
      finalAmount: 0
    }
  ],
  rules: [
    "La PMBSO comprende un periodo mínimo de tres años.",
    "El año 1 es vinculante y los años 2 y 3 son referenciales.",
    "La Fase de Identificación permite seleccionar y describir necesidades.",
    "La Fase de Clasificación y Priorización organiza y prioriza las necesidades en atención a la APM vigente y sus modificaciones.",
    "La Fase de Consolidación y Aprobación determina las necesidades finales en consistencia con el PIA aprobado.",
    "El Anexo N.° 01 es el Reporte de Necesidades del Área Usuaria.",
    "El Anexo N.° 02 es el Cuadro Multianual de Necesidades.",
    "Orden de prelación: servicios básicos, contratos vigentes, previsiones presupuestarias, servicios públicos estratégicos o priorizados y otras necesidades.",
    "En la fase final se considera información de almacén, bienes patrimoniales sin asignar y entregas pendientes de contratos vigentes.",
    "El CMN debe aprobarse dentro de los 15 días hábiles siguientes a la aprobación del PIA.",
    "El CMN aprobado debe publicarse dentro de los 5 días hábiles siguientes a su aprobación."
  ],
  strategyOptions: [
    {
      id: "A",
      text: "Mantener todas las necesidades y solicitar ampliación presupuestal.",
      correct: false
    },
    {
      id: "B",
      text: "Reducir proporcionalmente todas las necesidades.",
      correct: false
    },
    {
      id: "C",
      text: "Mantener servicios básicos, contratos vigentes y servicios estratégicos; reformular o diferir necesidades no críticas.",
      correct: true
    }
  ],
  apmRoles: [
    {
      id: "roleInformer",
      question: "¿Quién informa la modificación de la APM?",
      answer: "Oficina de Planeamiento y Presupuesto",
      options: ["Oficina de Planeamiento y Presupuesto", "Área usuaria", "Oficina de Abastecimiento"]
    },
    {
      id: "roleUpdater",
      question: "¿Quién actualiza la clasificación y priorización?",
      answer: "Área usuaria",
      options: ["Oficina de Planeamiento y Presupuesto", "Área usuaria", "Oficina de Abastecimiento"]
    },
    {
      id: "roleVerifier",
      question: "¿Quién verifica que las áreas usuarias incorporen la actualización?",
      answer: "Oficina de Abastecimiento",
      options: ["Oficina de Planeamiento y Presupuesto", "Área usuaria", "Oficina de Abastecimiento"]
    }
  ],
  validationQuestions: [
    {
      id: "v1",
      question: "¿Qué insumos se usan en la fase final?",
      answer: "Anexo N.° 01 de la Fase de Clasificación y Priorización y el PIA.",
      options: ["Anexo N.° 01 de la Fase de Clasificación y Priorización y el PIA.", "Solo el PAC del año anterior.", "Únicamente los requerimientos nuevos."]
    },
    {
      id: "v2",
      question: "¿Quién coordina la remisión oportuna del PIA a las áreas usuarias?",
      answer: "Oficina de Abastecimiento con Planeamiento y Presupuesto.",
      options: ["Oficina de Abastecimiento con Planeamiento y Presupuesto.", "Solo la máxima autoridad administrativa.", "Cada área usuaria por separado."]
    },
    {
      id: "v3",
      question: "¿Quién registra la información actualizada?",
      answer: "Áreas usuarias.",
      options: ["Áreas usuarias.", "Órgano de control institucional.", "Proveedor contratado."]
    },
    {
      id: "v4",
      question: "¿Quién consolida el CMN final?",
      answer: "Oficina de Abastecimiento.",
      options: ["Oficina de Abastecimiento.", "Tesorería.", "Gerencia de Comunicaciones."]
    },
    {
      id: "v5",
      question: "¿Quién aprueba el CMN?",
      answer: "Máxima autoridad administrativa.",
      options: ["Máxima autoridad administrativa.", "Cada área usuaria.", "Comité de selección."]
    },
    {
      id: "v6",
      question: "¿Cuál es el plazo para aprobar el CMN?",
      answer: "Dentro de los 15 días hábiles siguientes a la aprobación del PIA.",
      options: ["Dentro de los 15 días hábiles siguientes a la aprobación del PIA.", "Dentro de los 30 días calendario del inicio del año fiscal.", "Antes de formular el POI."]
    },
    {
      id: "v7",
      question: "¿Cuál es el plazo de publicación?",
      answer: "Dentro de los 5 días hábiles siguientes a su aprobación.",
      options: ["Dentro de los 5 días hábiles siguientes a su aprobación.", "Al cierre del ejercicio fiscal.", "No existe obligación de publicación."]
    }
  ]
};
