const exams = {
  javaBasic: {
    questions: [
      {
        question: "What is JVM?",
        options: [
          "Java Virtual Machine",
          "Java Variable Method",
          "Java Visual Machine",
          "None",
        ],
        answer: 0,
      },
      {
        question: "Which keyword creates object?",
        options: ["new", "make", "create", "build"],
        answer: 0,
      },
      {
        question: "Which primitive type stores integer?",
        options: ["String", "int", "float", "boolean"],
        answer: 1,
      },
      {
        question: "Which symbol ends statement?",
        options: [";", ":", ".", ","],
        answer: 0,
      },
      {
        question: "Array index starts at?",
        options: ["0", "1", "-1", "depends"],
        answer: 0,
      },
      {
        question: "Main method return type?",
        options: ["void", "int", "String", "boolean"],
        answer: 0,
      },
      {
        question: "Inheritance keyword?",
        options: ["extends", "implements", "inherits", "super"],
        answer: 0,
      },
      {
        question: "Which loop runs at least once?",
        options: ["for", "while", "do while", "foreach"],
        answer: 2,
      },
      {
        question: "Java file extension?",
        options: [".java", ".js", ".txt", ".class"],
        answer: 0,
      },
      {
        question: "Which is access modifier?",
        options: ["public", "visible", "open", "allow"],
        answer: 0,
      },
    ],
  },

  javaIntermediate: {
    questions: [
      {
        question: "Which collection allows duplicates?",
        options: ["Set", "List", "Map", "HashSet"],
        answer: 1,
      },
      {
        question: "Which keyword handles exception?",
        options: ["try", "check", "error", "safe"],
        answer: 0,
      },
      {
        question: "Superclass keyword?",
        options: ["super", "this", "extends", "parent"],
        answer: 0,
      },
      {
        question: "Map stores?",
        options: ["key-value", "single values", "array", "list"],
        answer: 0,
      },
      {
        question: "ArrayList size fixed?",
        options: ["Yes", "No", "Sometimes", "Null"],
        answer: 1,
      },
      {
        question: "Method overloading means?",
        options: [
          "Same name different params",
          "Same body",
          "Same return",
          "None",
        ],
        answer: 0,
      },
      {
        question: "Package for collections?",
        options: ["java.util", "java.io", "java.lang", "java.sql"],
        answer: 0,
      },
      {
        question: "Constructor name must?",
        options: ["Same as class", "Any name", "main", "init"],
        answer: 0,
      },
      {
        question: "Final variable means?",
        options: ["constant", "mutable", "temporary", "none"],
        answer: 0,
      },
      {
        question: "Interface keyword?",
        options: ["interface", "class", "abstract", "implements"],
        answer: 0,
      },
    ],
  },

  javaAdvanced: {
    questions: [
      {
        question: "Stream API introduced in?",
        options: ["Java 8", "Java 7", "Java 6", "Java 10"],
        answer: 0,
      },
      {
        question: "Lambda uses symbol?",
        options: ["->", "=>", "::", "<>"],
        answer: 0,
      },
      {
        question: "Thread package?",
        options: ["java.lang", "java.thread", "java.util", "java.io"],
        answer: 0,
      },
      {
        question: "Executor used for?",
        options: ["Thread management", "Loop", "IO", "Memory"],
        answer: 0,
      },
      {
        question: "Optional avoids?",
        options: [
          "NullPointerException",
          "Compile error",
          "Syntax error",
          "Loop",
        ],
        answer: 0,
      },
      {
        question: "Concurrent collection?",
        options: ["ConcurrentHashMap", "HashMap", "TreeMap", "ArrayList"],
        answer: 0,
      },
      {
        question: "Method reference symbol?",
        options: ["::", "->", "=>", ".."],
        answer: 0,
      },
      {
        question: "Immutable class?",
        options: ["String", "StringBuilder", "ArrayList", "Thread"],
        answer: 0,
      },
      {
        question: "Serialization interface?",
        options: ["Serializable", "Runnable", "Cloneable", "Comparable"],
        answer: 0,
      },
      {
        question: "Parallel stream method?",
        options: [
          "parallelStream",
          "parallel",
          "streamParallel",
          "multiStream",
        ],
        answer: 0,
      },
    ],
  },

  pythonBasic: {
    questions: [
      {
        question: "Function keyword?",
        options: ["def", "func", "function", "method"],
        answer: 0,
      },
      { question: "List uses?", options: ["[]", "{}", "()", "<>"], answer: 0 },
      {
        question: "Comment symbol?",
        options: ["#", "//", "--", "/*"],
        answer: 0,
      },
      {
        question: "String type?",
        options: ["str", "string", "text", "char"],
        answer: 0,
      },
      {
        question: "Loop keyword?",
        options: ["for", "loop", "repeat", "iterate"],
        answer: 0,
      },
      {
        question: "Boolean true?",
        options: ["True", "true", "1", "YES"],
        answer: 0,
      },
      {
        question: "Input function?",
        options: ["input()", "scan()", "read()", "enter()"],
        answer: 0,
      },
      {
        question: "Length function?",
        options: ["len()", "size()", "count()", "length()"],
        answer: 0,
      },
      {
        question: "Python extension?",
        options: [".py", ".python", ".pt", ".txt"],
        answer: 0,
      },
      {
        question: "Conditional keyword?",
        options: ["if", "when", "case", "check"],
        answer: 0,
      },
    ],
  },

  pythonIntermediate: {
    questions: [
      {
        question: "Dictionary uses?",
        options: ["{}", "[]", "()", "<>"],
        answer: 0,
      },
      {
        question: "Tuple immutable?",
        options: ["Yes", "No", "Sometimes", "Depends"],
        answer: 0,
      },
      {
        question: "List append method?",
        options: ["append()", "add()", "insert()", "push()"],
        answer: 0,
      },
      {
        question: "Import keyword?",
        options: ["import", "include", "using", "load"],
        answer: 0,
      },
      {
        question: "Lambda keyword?",
        options: ["lambda", "func", "def", "map"],
        answer: 0,
      },
      {
        question: "Remove list item?",
        options: ["remove()", "delete()", "drop()", "clear()"],
        answer: 0,
      },
      {
        question: "Set duplicates?",
        options: ["No", "Yes", "Sometimes", "Depends"],
        answer: 0,
      },
      {
        question: "Range creates?",
        options: ["sequence", "string", "dict", "tuple"],
        answer: 0,
      },
      {
        question: "Break exits?",
        options: ["loop", "function", "file", "class"],
        answer: 0,
      },
      {
        question: "Continue skips?",
        options: ["iteration", "function", "class", "all"],
        answer: 0,
      },
    ],
  },

  pythonAdvanced: {
    questions: [
      {
        question: "Decorator symbol?",
        options: ["@", "$", "#", "&"],
        answer: 0,
      },
      {
        question: "Inheritance syntax?",
        options: ["class A(B)", "extends", "inherits", "super"],
        answer: 0,
      },
      {
        question: "Generator uses?",
        options: ["yield", "return", "generate", "next"],
        answer: 0,
      },
      {
        question: "Exception block?",
        options: ["try", "test", "safe", "check"],
        answer: 0,
      },
      {
        question: "Finally block executes?",
        options: ["Always", "Never", "Sometimes", "Only error"],
        answer: 0,
      },
      {
        question: "Module keyword?",
        options: ["import", "include", "module", "using"],
        answer: 0,
      },
      {
        question: "Class constructor?",
        options: ["__init__", "init()", "constructor()", "new()"],
        answer: 0,
      },
      {
        question: "Private naming?",
        options: ["__var", "private", "hidden", "_var"],
        answer: 0,
      },
      {
        question: "Iterator method?",
        options: ["__iter__", "iterate", "next", "loop"],
        answer: 0,
      },
      {
        question: "Next value method?",
        options: ["__next__", "next()", "move()", "step()"],
        answer: 1,
      },
    ],
  },

  cppBasic: {
    questions: [
      {
        question: "Output object?",
        options: ["cout", "cin", "print", "echo"],
        answer: 0,
      },
      {
        question: "Input object?",
        options: ["cin", "cout", "scan", "read"],
        answer: 0,
      },
      {
        question: "Header for IO?",
        options: ["iostream", "stdio", "input", "stream"],
        answer: 0,
      },
      { question: "Statement ends?", options: [";", ":", ".", ","], answer: 0 },
      {
        question: "Integer type?",
        options: ["int", "integer", "num", "digit"],
        answer: 0,
      },
      {
        question: "Main return?",
        options: ["int", "void", "bool", "string"],
        answer: 0,
      },
      {
        question: "Comment line?",
        options: ["//", "#", "--", "/*"],
        answer: 0,
      },
      {
        question: "Array index starts?",
        options: ["0", "1", "-1", "depends"],
        answer: 0,
      },
      {
        question: "Boolean true?",
        options: ["true", "True", "1", "YES"],
        answer: 0,
      },
      {
        question: "Namespace keyword?",
        options: ["using", "namespace", "include", "import"],
        answer: 0,
      },
    ],
  },

  cppIntermediate: {
    questions: [
      {
        question: "Class keyword?",
        options: ["class", "object", "struct", "type"],
        answer: 0,
      },
      { question: "Pointer symbol?", options: ["*", "&", "@", "#"], answer: 0 },
      {
        question: "Reference symbol?",
        options: ["&", "*", "@", "#"],
        answer: 0,
      },
      {
        question: "Dynamic memory keyword?",
        options: ["new", "malloc", "create", "alloc"],
        answer: 0,
      },
      {
        question: "Delete memory keyword?",
        options: ["delete", "free", "remove", "clear"],
        answer: 0,
      },
      {
        question: "Inheritance symbol?",
        options: [":", "extends", "inherits", "super"],
        answer: 0,
      },
      {
        question: "Access private default in class?",
        options: ["Yes", "No", "Depends", "Only protected"],
        answer: 0,
      },
      {
        question: "Constructor name?",
        options: ["same as class", "main", "init", "new"],
        answer: 0,
      },
      {
        question: "Destructor symbol?",
        options: ["~", "!", "-", "*"],
        answer: 0,
      },
      {
        question: "Overloading means?",
        options: ["same name diff params", "same code", "same return", "none"],
        answer: 0,
      },
    ],
  },

  cppAdvanced: {
    questions: [
      {
        question: "Vector belongs to?",
        options: ["STL", "OOP", "IO", "Memory"],
        answer: 0,
      },
      {
        question: "Template keyword?",
        options: ["template", "generic", "type", "class"],
        answer: 0,
      },
      {
        question: "STL map stores?",
        options: ["key-value", "array", "list", "set"],
        answer: 0,
      },
      {
        question: "Virtual function keyword?",
        options: ["virtual", "override", "dynamic", "poly"],
        answer: 0,
      },
      {
        question: "Pure virtual syntax?",
        options: ["=0", "=1", "null", "empty"],
        answer: 0,
      },
      {
        question: "Smart pointer library?",
        options: ["memory", "smart", "pointer", "utility"],
        answer: 0,
      },
      {
        question: "Lambda symbol?",
        options: ["[]", "()", "{}", "<>"],
        answer: 0,
      },
      {
        question: "Auto keyword means?",
        options: ["type inference", "automatic loop", "memory", "pointer"],
        answer: 0,
      },
      {
        question: "Exception keyword?",
        options: ["try", "test", "safe", "check"],
        answer: 0,
      },
      {
        question: "Catch handles?",
        options: ["exception", "loop", "class", "file"],
        answer: 0,
      },
    ],
  },
};

const examNames = [
  "javaBasic",
  "javaIntermediate",
  "javaAdvanced",
  "pythonBasic",
  "pythonIntermediate",
  "pythonAdvanced",
  "cppBasic",
  "cppIntermediate",
  "cppAdvanced",
];

let currentExam;
let currentQuestion = 0;
let selectedAnswers = [];

function startExam(key) {
  currentExam = exams[key];
  currentQuestion = 0;
  selectedAnswers = [];
  reviewMode = false;

  document.getElementById("examList").classList.add("hidden");
  document.getElementById("examScreen").classList.remove("hidden");

  loadQuestion();
}

let reviewMode = false;

function loadQuestion() {
  let q = currentExam.questions[currentQuestion];

  document.getElementById("questionNumber").innerText = currentQuestion + 1;
  document.getElementById("progressFill").style.width =
    (currentQuestion + 1) * 10 + "%";
  document.getElementById("questionText").innerText = q.question;

  let buttons = document.querySelectorAll(".option");

  buttons.forEach((btn, index) => {
    btn.innerText = q.options[index];

    btn.classList.remove("selected", "correct", "wrong");

    if (reviewMode) {
      if (index === q.answer) {
        btn.classList.add("correct");
      }

      if (selectedAnswers[currentQuestion] === index && index !== q.answer) {
        btn.classList.add("wrong");
      }

      btn.onclick = null;
    } else {
      if (selectedAnswers[currentQuestion] === index) {
        btn.classList.add("selected");
      }

      btn.onclick = () => {
        selectedAnswers[currentQuestion] = index;

        buttons.forEach((b) => b.classList.remove("selected"));

        btn.classList.add("selected");
      };
    }
  });
}

function nextQuestion() {
  if (selectedAnswers[currentQuestion] == null) {
    alert("Please choose answer");
    return;
  }

  if (currentQuestion < 9) {
    currentQuestion++;
    loadQuestion();
  } else {
    finishExam();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

function finishExam() {
  let score = 0;

  currentExam.questions.forEach((q, index) => {
    if (selectedAnswers[index] === q.answer) {
      score++;
    }
  });

  const percent = score * 10;

  document.getElementById("examScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.remove("hidden");

  document.getElementById("resultBox").innerHTML = `
    <div class="result-card">

      <div class="score-circle">
        <span>${percent}%</span>
      </div>

      <h2>Exam Completed</h2>

      <p class="score">${score}/10 Correct Answers</p>

      <div class="result-progress">
        <div class="result-progress-fill" style="width:${percent}%"></div>
      </div>

      <p class="result-message">
        ${percent >= 50 ? "Good job! You passed this exam." : "Keep practicing and try again."}
      </p>

      <div class="result-buttons">
        <button onclick="reviewExam()">Review Exam</button>
        <button onclick="location.reload()">Back Home</button>
      </div>

    </div>
  `;
}

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".exam-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");

    const category = button.dataset.category;

    cards.forEach((card) => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

function reviewExam() {
  reviewMode = true;
  currentQuestion = 0;

  document.getElementById("resultScreen").classList.add("hidden");
  document.getElementById("examScreen").classList.remove("hidden");

  loadQuestion();
}