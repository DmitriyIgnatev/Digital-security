const moduleCardsData = [
  { title: "Фишинг и поддельные ссылки", category: "Фишинг", href: "module.html" },
  { title: "Сильные пароли и менеджеры паролей", category: "Пароли", href: "module.html" },
  { title: "Безопасность в социальных сетях", category: "Соцсети", href: "module.html" },
  { title: "Мошенничество в мессенджерах", category: "Мессенджеры", href: "module.html" },
  { title: "Кибербуллинг и способы защиты", category: "Кибербуллинг", href: "module.html" },
  { title: "Цифровой след и приватность", category: "Приватность", href: "module.html" },
  { title: "Защита личных данных", category: "Приватность", href: "module.html" },
  { title: "Безопасные онлайн-покупки", category: "Финансы", href: "module.html" },
  { title: "Публичный Wi‑Fi без риска", category: "Устройства", href: "module.html" },
  { title: "Резервные копии и восстановление", category: "Устройства", href: "module.html" },
  { title: "Двухфакторная аутентификация", category: "Пароли", href: "module.html" },
  { title: "Безопасность смартфона", category: "Устройства", href: "module.html" },
  { title: "Фейки, манипуляции и проверка источников", category: "Фейки", href: "module.html" },
  { title: "Семейная цифровая безопасность", category: "Семья", href: "module.html" },
  { title: "Безопасность файлов и вложений", category: "Файлы", href: "module.html" },
  { title: "Что делать, если аккаунт взломали", category: "Экстренные меры", href: "module.html" },
  { title: "Настройка приватности в браузере", category: "Приватность", href: "module.html" }
];

const docsData = [
  {
    title: "Как распознавать фишинговые письма",
    category: "Фишинг",
    summary: "Памятка по признакам поддельных писем, ссылок и форм, которые чаще всего используют злоумышленники."
  },
  {
    title: "Памятка по безопасным паролям",
    category: "Пароли",
    summary: "Короткое руководство по длине пароля, менеджерам паролей и двухфакторной аутентификации."
  },
  {
    title: "Что делать при утечке данных",
    category: "Экстренные меры",
    summary: "Пошаговый план действий: смена паролей, отзыв сессий, проверка устройств и уведомление сервисов."
  },
  {
    title: "Правила общения в сети",
    category: "Кибербуллинг",
    summary: "Материал о цифровой этике, токсичном контенте и способах защитить себя от кибербуллинга."
  },
  {
    title: "Безопасные настройки соцсетей",
    category: "Соцсети",
    summary: "Что скрыть в профиле, как ограничить аудиторию и как отслеживать подозрительную активность."
  },
  {
    title: "Чек-лист безопасности телефона",
    category: "Устройства",
    summary: "Минимальный набор настроек для защиты смартфона, приложений и резервных копий."
  },
  {
    title: "Как работать с публичным Wi‑Fi",
    category: "Устройства",
    summary: "Когда стоит отказаться от подключения, какие сервисы использовать и как снизить риски."
  },
  {
    title: "Защита личной информации",
    category: "Приватность",
    summary: "Подборка рекомендаций по конфиденциальности, цифровому следу и работе с разрешениями приложений."
  }
];

const quizSets = {
  home: [
    {
      question: "В одной из вакансий предлагают прислать документы и обсудить детали в стороннем мессенджере, а также оплатить стажировку, после чего гарантируют высокую зарплату. Стоит ли откликаться на такое объявление?",
      options: [
        "Нет, это похоже на мошенническую схему",
        "Да, если обещают быстрый ответ",
        "Да, если у компании красивый сайт",
        "Можно, если перевести только часть суммы"
      ],
      correct: 0
    },
    {
      question: "Какой пароль считается более надежным?",
      options: [
        "12345678",
        "Password2026",
        "M0rning!River_Coffee42",
        "qwertyui"
      ],
      correct: 2
    },
    {
      question: "Что нужно сделать в первую очередь, если пришло письмо от банка с просьбой срочно перейти по ссылке?",
      options: [
        "Открыть ссылку и быстро проверить счет",
        "Переслать письмо друзьям",
        "Проверить адрес отправителя и зайти в банк только через официальный сайт",
        "Ответить на письмо и уточнить детали"
      ],
      correct: 2
    },
    {
      question: "Какой из вариантов безопаснее при работе в общественном Wi‑Fi?",
      options: [
        "Вводить пароли на любых сайтах без ограничений",
        "Использовать только защищенные сайты и не проводить чувствительные операции",
        "Отключить обновления телефона",
        "Передать свой телефон знакомому для проверки"
      ],
      correct: 1
    },
    {
      question: "Почему важно включать двухфакторную аутентификацию?",
      options: [
        "Она делает профиль заметнее",
        "Она добавляет дополнительный шаг защиты при входе",
        "Она полностью заменяет пароль",
        "Она ускоряет загрузку сайтов"
      ],
      correct: 1
    }
  ],
  module: [
    {
      question: "Какой из примеров относится к фишингу?",
      options: [
        "Официальное письмо от сервиса с домена компании",
        "Сообщение с просьбой срочно ввести пароль на странице, похожей на знакомый сайт",
        "Уведомление из приложения после обновления",
        "Письмо от преподавателя с домашним заданием"
      ],
      correct: 1
    },
    {
      question: "Что помогает уменьшить цифровой след в интернете?",
      options: [
        "Публиковать больше личной информации",
        "Использовать одинаковый ник и пароль везде",
        "Ограничивать доступ к профилям и проверять настройки приватности",
        "Отключить антивирус"
      ],
      correct: 2
    },
    {
      question: "Если незнакомец просит код подтверждения из СМС, нужно:",
      options: [
        "Передать код, если собеседник вежливый",
        "Никому не сообщать код и прекратить разговор",
        "Опубликовать код в чате для проверки",
        "Сделать скриншот и отправить позже"
      ],
      correct: 1
    },
    {
      question: "Почему не стоит использовать один и тот же пароль в нескольких сервисах?",
      options: [
        "Потому что это замедляет интернет",
        "Потому что компрометация одного сервиса ставит под угрозу все остальные аккаунты",
        "Потому что так нельзя зарегистрироваться",
        "Потому что это запрещено браузером"
      ],
      correct: 1
    },
    {
      question: "Как лучше реагировать на кибербуллинг?",
      options: [
        "Отвечать агрессией на агрессию",
        "Игнорировать безопасность аккаунта",
        "Сохранять доказательства, блокировать нарушителя и обращаться за помощью",
        "Передавать свои логины и пароли друзьям"
      ],
      correct: 2
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  initAuthPages();
  initModulesPage();
  initDocsPage();
  initQuizCards();
  initLessonSidebar();
  initScrollTop();
});

const AUTH_STORAGE_KEY = "cybertech-auth-state";

function initAuthPages() {
  syncProfileLinks();
  initLoginPage();
  initProfilePage();
}

function syncProfileLinks() {
  const isLoggedIn = Boolean(getAuthState()?.isLoggedIn);
  const targetHref = isLoggedIn ? "profile.html" : "login.html";

  document.querySelectorAll("[data-profile-link]").forEach((link) => {
    link.setAttribute("href", targetHref);
  });
}

function initLoginPage() {
  const form = document.querySelector("[data-login-form]");
  if (!form) {
    return;
  }

  const loginInput = form.querySelector("[data-login-input]");
  const passwordInput = form.querySelector("[data-password-input]");
  const storedState = getAuthState();

  if (storedState) {
    if (loginInput && storedState.login) {
      loginInput.value = storedState.login;
    }

    if (passwordInput && storedState.password) {
      passwordInput.value = storedState.password;
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = loginInput ? loginInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value : "";

    saveAuthState({
      isLoggedIn: true,
      login,
      password
    });

    syncProfileLinks();
    window.location.href = "profile.html";
  });
}

function initProfilePage() {
  const profilePage = document.querySelector("[data-profile-page]");
  if (!profilePage) {
    return;
  }

  const authState = getAuthState();
  if (!authState?.isLoggedIn) {
    window.location.href = "login.html";
    return;
  }

  const login = authState.login || "";
  const nameField = profilePage.querySelector("[data-profile-name]");
  const surnameField = profilePage.querySelector("[data-profile-surname]");
  const phoneField = profilePage.querySelector("[data-profile-phone]");
  const emailField = profilePage.querySelector("[data-profile-email]");

  if (nameField && login && !looksLikeEmail(login) && !looksLikePhone(login)) {
    nameField.textContent = login;
  }

  if (surnameField && login && looksLikeEmail(login)) {
    surnameField.textContent = "Пользователь";
  }

  if (phoneField && looksLikePhone(login)) {
    phoneField.textContent = login;
  }

  if (emailField && looksLikeEmail(login)) {
    emailField.textContent = login;
  }
}

function getAuthState() {
  try {
    const rawState = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return rawState ? JSON.parse(rawState) : null;
  } catch (error) {
    return null;
  }
}

function saveAuthState(state) {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
}

function looksLikeEmail(value) {
  return value.includes("@");
}

function looksLikePhone(value) {
  return /^[+\d][\d\s()-]{5,}$/.test(value);
}

function initModulesPage() {
  const grid = document.querySelector("[data-modules-grid]");
  if (!grid) {
    return;
  }

  const form = document.querySelector('[data-search-form="modules"]');
  const input = document.querySelector('[data-search-input="modules"]');
  const filters = [...document.querySelectorAll('[data-filter-group="modules"] [data-category]')];
  let activeCategory = "Все модули";
  let visibleCount = 14;

  const render = () => {
    const term = input ? input.value.trim().toLowerCase() : "";
    const filteredItems = moduleCardsData.filter((item) => {
      const matchesCategory = activeCategory === "Все модули" || item.category === activeCategory;
      const haystack = `${item.title} ${item.category}`.toLowerCase();
      return matchesCategory && haystack.includes(term);
    });

    if (!filteredItems.length) {
      grid.innerHTML = '<div class="empty-state">По вашему запросу ничего не найдено. Попробуйте другой фильтр или ключевое слово.</div>';
      return;
    }

    const visibleItems = filteredItems.slice(0, visibleCount);
    grid.innerHTML = visibleItems
      .map(
        (item) => `
          <article class="module-card">
            <div class="module-card-media" aria-hidden="true"></div>
            <div class="module-card-body">
              <h3>${item.title}</h3>
              <a class="button button-primary" href="${item.href}">Применить</a>
            </div>
          </article>
        `
      )
      .join("");

    if (filteredItems.length > visibleCount) {
      grid.insertAdjacentHTML(
        "beforeend",
        `
          <article class="load-more-card">
            <button class="button button-primary" type="button" data-load-more>Загрузить еще</button>
          </article>
        `
      );

      const loadMoreButton = grid.querySelector("[data-load-more]");
      if (loadMoreButton) {
        loadMoreButton.addEventListener("click", () => {
          visibleCount += 3;
          render();
        });
      }
    }
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      visibleCount = 14;
      render();
    });
  }

  if (input) {
    input.addEventListener("input", () => {
      visibleCount = 14;
      render();
    });
  }

  filters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      activeCategory = filterButton.dataset.category || "Все модули";
      visibleCount = 14;
      filters.forEach((button) => button.classList.remove("active"));
      filterButton.classList.add("active");
      render();
    });
  });

  render();
}

function initDocsPage() {
  const list = document.querySelector("[data-docs-list]");
  if (!list) {
    return;
  }

  const form = document.querySelector('[data-search-form="docs"]');
  const input = document.querySelector('[data-search-input="docs"]');
  const filters = [...document.querySelectorAll('[data-filter-group="docs"] [data-category]')];
  let activeCategory = "Все документы";

  const render = () => {
    const term = input ? input.value.trim().toLowerCase() : "";
    const filteredItems = docsData.filter((item) => {
      const matchesCategory = activeCategory === "Все документы" || item.category === activeCategory;
      const haystack = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
      return matchesCategory && haystack.includes(term);
    });

    if (!filteredItems.length) {
      list.innerHTML = '<div class="empty-state">Документы не найдены. Попробуйте выбрать другой раздел или изменить текст поиска.</div>';
      return;
    }

    list.innerHTML = filteredItems
      .map(
        (item) => `
          <article class="doc-item">
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
          </article>
        `
      )
      .join("");
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      render();
    });
  }

  if (input) {
    input.addEventListener("input", render);
  }

  filters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      activeCategory = filterButton.dataset.category || "Все документы";
      filters.forEach((button) => button.classList.remove("active"));
      filterButton.classList.add("active");
      render();
    });
  });

  render();
}

function initQuizCards() {
  const quizCards = [...document.querySelectorAll("[data-quiz-id]")];

  quizCards.forEach((quizCard) => {
    const quizId = quizCard.dataset.quizId;
    const questions = quizSets[quizId];

    if (!questions || !questions.length) {
      return;
    }

    const questionElement = quizCard.querySelector("[data-quiz-question]");
    const optionsElement = quizCard.querySelector("[data-quiz-options]");
    const progressElement = quizCard.querySelector("[data-quiz-progress]");
    const prevButton = quizCard.querySelector("[data-quiz-prev]");
    const nextButton = quizCard.querySelector("[data-quiz-next]");
    const resultsElement = quizCard.querySelector("[data-quiz-result]");

    let currentIndex = 0;
    const answers = Array(questions.length).fill(null);
    let finished = false;

    const renderQuestion = () => {
      const currentQuestion = questions[currentIndex];
      if (questionElement) {
        questionElement.textContent = currentQuestion.question;
      }

      if (optionsElement) {
        optionsElement.innerHTML = currentQuestion.options
          .map((option, optionIndex) => {
            const stateClass = answers[currentIndex] === optionIndex ? " selected" : "";
            return `
              <button
                class="quiz-option${stateClass}"
                type="button"
                data-option-index="${optionIndex}"
              >
                ${option}
              </button>
            `;
          })
          .join("");

        [...optionsElement.querySelectorAll("[data-option-index]")].forEach((optionButton) => {
          optionButton.addEventListener("click", () => {
            answers[currentIndex] = Number(optionButton.dataset.optionIndex);
            render();
          });
        });
      }

      if (progressElement) {
        progressElement.textContent = `${currentIndex + 1}/${questions.length}`;
      }

      if (prevButton) {
        prevButton.disabled = currentIndex === 0;
      }

      if (nextButton) {
        nextButton.textContent = currentIndex === questions.length - 1 ? "Завершить" : "Вперед";
      }
    };

    const renderResults = () => {
      const correctAnswers = answers.reduce((count, answer, index) => {
        return count + (answer === questions[index].correct ? 1 : 0);
      }, 0);

      if (questionElement) {
        questionElement.textContent = "Результат тестирования";
      }

      if (optionsElement) {
        optionsElement.innerHTML = "";
      }

      if (resultsElement) {
        resultsElement.innerHTML = `
          <div class="quiz-result">
            <h3 class="quiz-result-title">${correctAnswers} из ${questions.length} ответов верны</h3>
            <p class="quiz-result-note">
              Отличный старт. Если какие-то темы вызвали сомнения, переходите к модулю и закрепите материал на практике.
            </p>
          </div>
        `;
      }

      if (progressElement) {
        progressElement.textContent = "Готово";
      }

      if (prevButton) {
        prevButton.disabled = false;
      }

      if (nextButton) {
        nextButton.textContent = "Пройти заново";
      }
    };

    const render = () => {
      if (resultsElement) {
        resultsElement.innerHTML = "";
      }

      if (finished) {
        renderResults();
      } else {
        renderQuestion();
      }
    };

    if (prevButton) {
      prevButton.addEventListener("click", () => {
        if (finished) {
          finished = false;
          currentIndex = Math.max(questions.length - 1, 0);
          render();
          return;
        }

        currentIndex = Math.max(0, currentIndex - 1);
        render();
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", () => {
        if (finished) {
          answers.fill(null);
          currentIndex = 0;
          finished = false;
          render();
          return;
        }

        if (answers[currentIndex] === null) {
          return;
        }

        if (currentIndex === questions.length - 1) {
          finished = true;
        } else {
          currentIndex += 1;
        }

        render();
      });
    }

    render();
  });
}

function initLessonSidebar() {
  const lessonButtons = [...document.querySelectorAll(".lesson-sidebar [data-target]")];
  if (!lessonButtons.length) {
    return;
  }

  lessonButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.target;
      const targetElement = targetId ? document.getElementById(targetId) : null;

      lessonButtons.forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function initScrollTop() {
  const button = document.querySelector("[data-scroll-top]");
  if (!button) {
    return;
  }

  const toggleVisibility = () => {
    button.classList.toggle("is-hidden", window.scrollY < 520);
  };

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  toggleVisibility();
  window.addEventListener("scroll", toggleVisibility, { passive: true });
}
