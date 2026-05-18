// ОТДЕЛЬНЫЙ БЛОК (МАССИВ) С ВОПРОСАМИ КВИЗА
const quizData = [
    {
        question: "1. Какой длины должен быть действительно безопасный пароль?",
        options: ["5-7 символов", "8-9 символов", "От 10-12 символов и более"],
        correct: 2,
        explain: "Длина имеет решающее значение. Каждый дополнительный символ увеличивает время автоматического подбора (брутфорса) в геометрической професси."
    },
    {
        question: "2. Вам пришло письмо от банка о блокировке карты с ссылкой для подтверждения. Ваши действия?",
        options: ["Сразу перейду и введу данные карты", "Игнорирую письмо и проверю инфо через официальное приложение или горячую линию", "Перешлю друзьям"],
        correct: 1,
        explain: "Это фишинг. Банки и официальные сервисы никогда не присылают ссылки для ввода конфиденциальных данных в теле письма."
    },
    {
        question: "3. Можно ли использовать один сложный пароль на разных сайтах?",
        options: ["Да, если он очень длинный", "Нет, для каждого критически важного сервиса пароль должен быть уникальным", "Да, если менять в нем последнюю цифру"],
        correct: 1,
        explain: "Если злоумышленники взломают базу данных одного мелкого сайта, они сразу же попробуют этот пароль на вашей почте, Госуслугах и банках."
    },
    {
        question: "4. Что такое двухфакторная аутентификация (2FA)?",
        options: ["Ввод двух разных паролей по очереди", "Подтверждение входа в аккаунт вторым способом (например, СМС-кодом или push-уведомлением)", "Проверка компьютера двумя антивирусами"],
        correct: 1,
        explain: "2FA защитит аккаунт, даже если хакеры узнали ваш основной пароль, так как им всё равно понадобится доступ к вашему телефону."
    },
    {
        question: "5. Безопасно ли заходить в онлайн-банк через общественный Wi-Fi (в кафе или метро)?",
        options: ["Да, если сеть защищена паролем заведения", "Да, если заходить через режим инкогнито в браузере", "Нет, трафик может быть перехвачен злоумышленниками"],
        correct: 2,
        explain: "Общественные сети часто подменяются или прослушиваются. Если необходимо войти в банк, лучше использовать мобильный интернет или надежный VPN."
    },
    {
        question: "6. Что из этого является примером «социальной инженерии»?",
        options: ["Взлом сайта через уязвимость в коде", "Звонок от 'службы безопасности' с просьбой продиктовать код из СМС", "Заражение компьютера вирусом через флешку"],
        correct: 1,
        explain: "Социальная инженерия — это метод манипуляции людьми с целью заставить их добровольно отдать свои пароли или деньги."
    },
    {
        question: "7. Как лучше всего хранить большое количество сложных паролей?",
        options: ["Записать в текстовый файл на рабочем столе", "Использовать специальную программу — менеджер паролей", "Записать в заметки в телефоне"],
        correct: 1,
        explain: "Менеджеры паролей шифруют базу данных. Файлы на ПК или заметки в телефоне легко украсть при заражении устройства вирусом-шпионом."
    },
    {
        question: "8. Вы нашли на улице или в коридоре колледжа красивую фирменную флешку. Ваши действия?",
        options: ["Вставлю в свой ПК, чтобы посмотреть, чей это файл и вернуть", "Выброшу или передам администрации, не вставляя в компьютер", "Заберу себе и сразу отформатирую"],
        correct: 1,
        explain: "Существуют USB-киллеры (ломающие железо) или флешки с автозапуском вредоносного ПО. Вставлять чужие устройства в ПК строго запрещено."
    },
    {
        question: "9. Какое расширение файла из интернета должно вызвать максимальное подозрение, если вы скачивали картинку или реферат?",
        options: [".png или .jpg", ".docx или .pdf", ".exe или .bat"],
        correct: 2,
        explain: "Расширения .exe и .bat — это исполняемые файлы (программы). Под их видом злоумышленники часто маскируют вирусы и трояны."
    },
    {
        question: "10. Что делает вирус-вымогатель (Ransomware), попав на компьютер?",
        options: ["Шифрует все файлы и требует деньги за ключ разблокировки", "Показывает много рекламы в браузере", "Майнит криптовалюту, перегревая процессор"],
        correct: 0,
        explain: "Вымогатели блокируют доступ к личным фото и документам с помощью стойкого шифрования. Помогает против них регулярный бэкап в облако."
    }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsBlock = document.getElementById("options-block");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const resultText = document.getElementById("result-text");
const resultVerdict = document.getElementById("result-verdict");
const currentStepSpan = document.getElementById("current-step");

function loadQuestion() {
    feedback.classList.add("hidden");
    nextBtn.classList.add("hidden");
    optionsBlock.innerHTML = "";
    
    currentStepSpan.innerText = currentQuestion + 1;
    let q = quizData[currentQuestion];
    questionText.innerText = q.question;
    
    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.onclick = () => selectOption(index, button);
        optionsBlock.appendChild(button);
    });
}

function selectOption(index, button) {
    let q = quizData[currentQuestion];
    const buttons = optionsBlock.getElementsByClassName("option-btn");
    
    for (let btn of buttons) { btn.disabled = true; }
    
    if (index === q.correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        buttons[q.correct].classList.add("correct");
    }
    
    feedback.innerText = q.explain;
    feedback.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
}

nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    resultText.innerText = `Вы набрали ${score} из ${quizData.length} баллов.`;
    
    if (score >= 8) {
        resultVerdict.innerText = "Отличный результат! Ваша цифровая грамотность на высоте.";
    } else if (score >= 5) {
        resultVerdict.innerText = "Хороший результат, но вам стоит повторить правила защиты от фишинга.";
    } else {
        resultVerdict.innerText = "Низкий уровень безопасности. Рекомендуем внимательно изучить материалы сайта!";
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    loadQuestion();
}

loadQuestion();