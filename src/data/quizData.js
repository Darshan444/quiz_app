// Sample quiz data matching the design
export const quizData = {
  categories: [
    {
      id: "js_basics",
      name: "Javascript Basic",
      questions: [
        {
          id: "q1",
          question: "Which method can be used to round a number to the nearest integer in JavaScript?",
          options: [
            "This method rounds a number up to the nearest integer, regardless of its decimal part.",
            "This method rounds a number down to the nearest integer, ignoring the decimal part.",
            "This method rounds a number to the nearest integer based on its decimal value.",
            "This method generates a random number between 0 and 1, without rounding."
          ],
          correctAnswer: 2, // index-based (0-3)
          timeLimit: 10
        },
        {
          id: "q2",
          question: "What is the correct syntax for referring to an external script called 'script.js'?",
          options: [
            "<script name='script.js'>",
            "<script href='script.js'>",
            "<script src='script.js'>",
            "<script file='script.js'>"
          ],
          correctAnswer: 2,
          timeLimit: 10
        },
        {
          id: "q3",
          question: "Which company developed JavaScript?",
          options: [
            "Microsoft",
            "Netscape",
            "Google",
            "Mozilla"
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "q4",
          question: "What does 'DOM' stand for?",
          options: [
            "Document Object Model",
            "Data Object Management",
            "Dynamic Object Method",
            "Document Oriented Model"
          ],
          correctAnswer: 0,
          timeLimit: 10
        },
        {
          id: "q5",
          question: "Which method is used to add an element to the end of an array?",
          options: [
            "append()",
            "push()",
            "add()",
            "insert()"
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "q6",
          question: "What is the correct way to declare a variable in JavaScript?",
          options: [
            "variable x = 5",
            "var x = 5",
            "declare x = 5",
            "x := 5"
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "q7",
          question: "Which operator is used for strict equality comparison?",
          options: [
            "==",
            "===",
            "=",
            "!=="
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "q8",
          question: "What will console.log(typeof null) output?",
          options: [
            "null",
            "undefined",
            "object",
            "boolean"
          ],
          correctAnswer: 2,
          timeLimit: 10
        },
        {
          id: "q9",
          question: "Which method is used to remove the last element from an array?",
          options: [
            "pop()",
            "remove()",
            "delete()",
            "splice()"
          ],
          correctAnswer: 0,
          timeLimit: 10
        },
        {
          id: "q10",
          question: "What is the purpose of the 'use strict' directive?",
          options: [
            "To enable strict mode for better error checking",
            "To improve performance",
            "To enable ES6 features",
            "To compress the code"
          ],
          correctAnswer: 0,
          timeLimit: 10
        }
      ]
    },
    {
      id: "angular_basic",
      name: "Angular Basic",
      questions: [
        {
          id: "a1",
          question: "What is Angular?",
          options: [
            "A JavaScript library",
            "A TypeScript-based web application framework",
            "A CSS framework",
            "A database management system"
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "a2",
          question: "Which decorator is used to define a component in Angular?",
          options: [
            "@Injectable",
            "@Component",
            "@Directive",
            "@Pipe"
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "a3",
          question: "What is the purpose of Angular CLI?",
          options: [
            "To run Angular applications",
            "To create, build, and maintain Angular applications",
            "To debug Angular code",
            "To deploy Angular applications"
          ],
          correctAnswer: 1,
          timeLimit: 10
        }
      ]
    },
    {
      id: "react_advance",
      name: "React.js Advance",
      questions: [
        {
          id: "r1",
          question: "What is the purpose of useEffect hook?",
          options: [
            "To manage component state",
            "To perform side effects in functional components",
            "To create context",
            "To optimize performance"
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "r2",
          question: "Which method is used to update state in class components?",
          options: [
            "updateState()",
            "setState()",
            "changeState()",
            "modifyState()"
          ],
          correctAnswer: 1,
          timeLimit: 10
        }
      ]
    },
    {
      id: "flutter",
      name: "Flutter",
      questions: [
        {
          id: "f1",
          question: "What language is Flutter primarily written in?",
          options: [
            "Java",
            "Dart",
            "Kotlin",
            "Swift"
          ],
          correctAnswer: 1,
          timeLimit: 10
        },
        {
          id: "f2",
          question: "Which company developed Flutter?",
          options: [
            "Facebook",
            "Google",
            "Microsoft",
            "Apple"
          ],
          correctAnswer: 1,
          timeLimit: 10
        }
      ]
    }
  ]
};