const quizData = [
        {
         question: "What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "High Tech Modern Language",
        c: " Hyperlinks and Text Markup Language",
        d: "Home Tool Markup Language",
        correct: "a"
      },
    {
      question: "Which of the following tags is considered a semantic HTML tag?",
       a: "<div>",
       b: "<span>",
       c: "<header>",
       d: "<section>",
       correct: "c",
    },
    {
        question: "What is the CSS property used to change the cursor style when hovering over an element?",
        a: "mouse-style",
        b: "cursor",
        c: "pointer-events",
        d: "hover-effect",
        correct:"b",
    },
    {
        question: "Which of the following is NOT part of the CSS Box Model?",
        a: "Margin",
        b: "Padding",
        c: "Border",
        d: "Spacing",
        correct: "d",
    },
    {
        question:"How can you make a flex container start items from bottom to top?",
        a: "flex-direction: column-reverse",
        b: "flex-direction: row-reverse",
        c: "align-items: flex-end",
        d: "justify-content: flex-end",
        correct: "a",
    },
   {
        question: "What is the default z-index value of an element?",
        a: "0",
        b: "1",
        c: "auto",
        d: "null",
        correct: "c"
      },
      {
        question: "Which CSS property is used to change the text color?",
        a: "text-color",
        b: "font-color",
        c: "color",
        d: "background-color",
        correct: "c"
      },
      {
        question: "What is the result of typeof null in JavaScript?",
        a: "'null'",
        b: "'undefined'",
        c: "'object'",
        d: "'number'",
        correct: "c"
      },
      {
        question: "Which operator is used for comparison checking both type and value?",
        a: "==",
        b: "===",
        c: "=",
        d: "!==",
        correct: "b"
      },
      {
        question: "Which array method creates a new array by applying a function to every element?",
        a: "forEach()",
        b: "map()",
        c: "filter()",
        d: "reduce()",
        correct: "b"
      },
      {
        question: "What happens when you use console.log(2 + '2')?",
        a: "4",
        b: "22",
        c: "2",
        d: "Error",
        correct: "b"
      },
      {
        question: "Which of the following is considered 'Truthy' in JavaScript?",
        a: "0",
        b: "1",
        c: "false",
        d: "hello",
        correct: "d"
      },
        {
          question: "How do you define a constant in JavaScript?",
          a: "var",
          b: "let",
          c:  "const",
          d: "fixed",
          correct: "c"
        },
        {
          question: "What is the output of setTimeout(() => console.log('Hello'), 0) immediately after console.log('World')?",
          a: "Hello World",
          b: "World Hello",
          c: "Hello",
          d: "World",
          correct: "a"
        },
        {
          question: "Which Hook is used to manage state inside functional components?",
          a: "useEffect",
          b: "useState",
          c: "useContext",
          d: "useReducer",
          correct: "b"
        },
        {
          question: "What is the behavior of useEffect when passing an empty dependency array []?",
          a: "Runs after every render",
          b: "Runs once on mount",
          c: "Never runs",
          d: "Runs only on state update",
          correct: "b"
        },
        {
          question: "How do you pass data from a parent component to a child component in React?",
          a: "State",
          b: "Props",
          c: "Context",
          d: "Redux",
          correct: "b"
        },
        {
          question: "What is the HTTP status code that means 'Not Found'?",
          a: "404",
          b: "403",
          c: "200",
          d: "505",
          correct: "a"
        },
        {
          question: "Which of the following is used to store data in the browser that does not expire when the tab closes?",
          a: "Cookies",
          b: "SessionStorage",
          c: "LocalStorage",
          d: "Memory",
          correct: "c"
        },
        {
          question: "What is the purpose of 'Minification' for CSS and JS files?",
          a: "Improve security",
          b: "Reduce file size and speed up loading",
          c: "Make code easier to read",
          d: "Fix bugs",
          correct: "b"
        }
];

function myFunction() {
  document.getElementById("demo").style.display = "none";
  document.getElementById("quiz").style.display = "block";
}



const quiz= document.getElementById('quiz')
const answerEls= document.querySelectorAll('.answer')
const questionEl = document.getElementById('question')

const a_text = document.getElementById('a_text')
const b_text = document.getElementById('b_text')
const c_text = document.getElementById('c_text')
const d_text = document.getElementById('d_text')
const submition = document.getElementById('submit')
 

let currentQuiz = 0
let score = 0

loadQuiz()

function loadQuiz() {
    deselectAnswers()

    const currentQuizData = quizData[currentQuiz]

    questionEl.innerText = currentQuizData.question
    a_text.innerText = currentQuizData.a
    b_text.innerText = currentQuizData.b
    c_text.innerText = currentQuizData.c
    d_text.innerText = currentQuizData.d
}

function deselectAnswers() {
    answerEls.forEach(answerEl => answerEl.checked = false)
}

function getSelected() {
    let answer
    answerEls.forEach(answerEl => {
        if(answerEl.checked){
            answer = answerEl.id
        }
    })
    return answer
}

 submit.addEventListener('click', () => {

    const answer = getSelected()
    if(answer) {
        if(answer === quizData[currentQuiz].correct) {
            score++
        }
        currentQuiz++

        if(currentQuiz < quizData.length) {
            loadQuiz()
        } else {
            quiz.innerHTML = `
            <h2>You answered ${score*5}/${quizData.length*5} question correctly</h2>

            <button onclick="location.reload()">Reload</button>
           `
        }     
    }
    })