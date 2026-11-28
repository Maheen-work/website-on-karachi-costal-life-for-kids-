const questions = [
    {
        question: "Why do sea turtles come onto beaches?",
        options: ["To lay eggs","To find trees","To sleep in caves","To catch birds"],
        answer: "To lay eggs"
    },
    {
        question: "What do flamingos use their specially shaped beaks for?",
        options: ["Digging holes","Filtering food from water","Climbing trees","Breaking shells"],
        answer: "Filtering food from water"
    },
    {
        question: "How do dolphins usually communicate with each other?",
        options: ["By making sounds","By changing colours","By tapping rocks","By waving their fins"],
        answer: "By making sounds"
    },
    {
        question: "What helps a mudskipper move across muddy surfaces?",
        options: ["Its wings","Its strong fins","Its long tail","Its sharp claws"],
        answer: "Its strong fins"
    },
    {
        question: "What is special about a male fiddler crab?",
        options: ["It has one enlarged claw","It can fly","It changes into a fish","It has eight eyes"],
        answer: "It has one enlarged claw"
    },
    {
        question: "Why are mangrove forests important for coastal wildlife?",
        options: ["They provide shelter and nursery areas","They produce salt","They stop all rainfall","They remove all ocean waves"],
        answer: "They provide shelter and nursery areas"
    },
    {
        question: "What is the main food of many green sea turtles?",
        options: ["Seagrass and algae","Tree leaves","Small birds","Grass seeds"],
        answer: "Seagrass and algae"
    },
    {
        question: "How does a fishing cat catch much of its prey?",
        options: ["By hunting near water","By flying above rivers","By digging deep tunnels","By climbing underwater trees"],
        answer: "By hunting near water"
    },
    {
        question: "Why should we avoid throwing plastic into the sea?",
        options: ["It can harm marine animals","It makes fish grow faster","It cleans the ocean","It creates more coral reefs"],
        answer: "It can harm marine animals"
    },
    {
        question: "What is one way people can help protect Karachi's coastal wildlife?",
        options: ["Keeping beaches clean","Disturbing animal nests","Throwing waste into the sea","Destroying mangroves"],
        answer: "Keeping beaches clean"
    }
];

const quiz = document.getElementById("quiz");

let currentQuestion = 0;
let score = 0;

function showQuestion()
{
    const q = questions[currentQuestion];

    quiz.innerHTML = "";

    const progress = document.createElement("p");
    progress.textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;
    progress.classList.add("score");
    quiz.appendChild(progress);

    const questionTitle = document.createElement("h2");
    questionTitle.textContent = q.question;
    questionTitle.classList.add("question");
    quiz.appendChild(questionTitle);

    q.options.forEach(function(option)
    {
        const button = document.createElement("button");
        button.textContent = option;
        button.type = "button";

        button.addEventListener("click",function()
        {
            checkAnswer(option);
        });

        quiz.appendChild(button);
    });
}

function checkAnswer(selectedAnswer)
{
    const correctAnswer = questions[currentQuestion].answer;
    const buttons = quiz.querySelectorAll("button");

    buttons.forEach(function(button)
    {
        button.disabled = true;

        if(button.textContent === correctAnswer)
        {
            button.classList.add("correct");
        }
        else if(button.textContent === selectedAnswer)
        {
            button.classList.add("wrong");
        }
    });

    const feedback = document.createElement("p");

    if(selectedAnswer === correctAnswer)
    {
        score++;
        feedback.textContent = "Correct! Well done!";
    }
    else
    {
        feedback.textContent = "Not quite! The correct answer is: " + correctAnswer;
    }

    quiz.appendChild(feedback);

    const nextButton = document.createElement("button");
    nextButton.textContent = currentQuestion === questions.length - 1 ? "See Results" : "Next Question";
    nextButton.classList.add("btn");

    nextButton.addEventListener("click",function()
    {
        currentQuestion++;

        if(currentQuestion < questions.length)
        {
            showQuestion();
        }
        else
        {
            showResults();
        }
    });

    quiz.appendChild(nextButton);
}

function showResults()
{
    quiz.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Quiz Completed!";
    quiz.appendChild(heading);

    const result = document.createElement("p");
    result.textContent = "You scored " + score + " out of " + questions.length + "!";
    quiz.appendChild(result);

    const message = document.createElement("p");

    if(score === 10)
    {
        message.textContent = "Amazing! You are a coastal wildlife expert!";
    }
    else if(score >= 7)
    {
        message.textContent = "Great job! You know a lot about coastal wildlife!";
    }
    else if(score >= 4)
    {
        message.textContent = "Good effort! Keep learning about marine life!";
    }
    else
    {
        message.textContent = "Keep exploring and try again!";
    }

    quiz.appendChild(message);

    const restartButton = document.createElement("button");
    restartButton.textContent = "Play Again";
    restartButton.classList.add("btn");

    restartButton.addEventListener("click",function()
    {
        currentQuestion = 0;
        score = 0;
        showQuestion();
    });

    quiz.appendChild(restartButton);
}

showQuestion();
