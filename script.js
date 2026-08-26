/* =====================================
   SIGN UP
===================================== */

const signupForm =
    document.getElementById("signupForm");


if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();


            const name =
                document
                    .getElementById("signupName")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("signupEmail")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("signupPassword")
                    .value;


            const confirmPassword =
                document
                    .getElementById("confirmPassword")
                    .value;


            if (password !== confirmPassword) {

                alert(
                    "Passwords do not match ❌"
                );

                return;
            }


            const user = {

                name: name,

                email: email,

                password: password

            };


            localStorage.setItem(
                "studentUser",
                JSON.stringify(user)
            );


            alert(
                "Account created successfully ✅"
            );


            window.location.href =
                "index.html";

        }
    );
}



/* =====================================
   LOGIN
===================================== */

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();


            const email =
                document
                    .getElementById("loginEmail")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("loginPassword")
                    .value;


            const savedUser =
                JSON.parse(
                    localStorage.getItem(
                        "studentUser"
                    )
                );


            if (!savedUser) {

                alert(
                    "No account found. Please sign up first."
                );

                return;
            }


            if (
                email === savedUser.email &&
                password === savedUser.password
            ) {

                localStorage.setItem(
                    "isLoggedIn",
                    "true"
                );


                window.location.href =
                    "home.html";

            } else {

                alert(
                    "Incorrect email or password ❌"
                );

            }

        }
    );
}



/* =====================================
   HOME PAGE
===================================== */

const checklist =
    document.getElementById("checklist");


if (checklist) {


    /* ================================
       CHECK LOGIN
    ================================= */

    const isLoggedIn =
        localStorage.getItem(
            "isLoggedIn"
        );


    const user =
        JSON.parse(
            localStorage.getItem(
                "studentUser"
            )
        );


    if (
        isLoggedIn !== "true" ||
        !user
    ) {

        window.location.href =
            "index.html";

    } else {


        /* ================================
           USER NAME
        ================================= */

        document.getElementById(
            "studentName"
        ).textContent =
            user.name;


        document.getElementById(
            "welcomeName"
        ).textContent =
            user.name;



        /* ================================
           QUESTIONS FROM DRAW.IO
        ================================= */

        const questions = [

            "Is the information necessary for the situation?",

            "Do I know who I am sharing it with?",

            "Is the person or entity trustworthy?",

            "Is the information personal or sensitive? (e.g., passwords, ID numbers, addresses, or account details).",

            "If I am unsure, I stop and ask a teacher or a guardian before sharing.",

            "Could I share less information instead?",

            "If it is sensitive, I do not share it openly; I share it only with a trusted party and for a valid reason."

        ];



        /* ================================
           LOAD PREVIOUS ANSWERS
        ================================= */

        let answers =
            JSON.parse(
                localStorage.getItem(
                    "taskAnswers"
                )
            ) || {};



        /* ================================
           SHOW QUESTIONS
        ================================= */

        function renderQuestions() {

            checklist.innerHTML = "";


            questions.forEach(
                (question, index) => {


                    const questionBox =
                        document.createElement(
                            "div"
                        );


                    questionBox.className =
                        "task";


                    /* Question */

                    const questionText =
                        document.createElement(
                            "div"
                        );


                    questionText.className =
                        "task-text";


                    questionText.textContent =
                        `${index + 1}. ${question}`;



                    /* Buttons */

                    const buttons =
                        document.createElement(
                            "div"
                        );


                    buttons.className =
                        "task-buttons";



                    /* YES */

                    const yesButton =
                        document.createElement(
                            "button"
                        );


                    yesButton.className =
                        "task-btn yes-btn";


                    yesButton.textContent =
                        "✓ Yes";



                    /* NO */

                    const noButton =
                        document.createElement(
                            "button"
                        );


                    noButton.className =
                        "task-btn no-btn";


                    noButton.textContent =
                        "✕ No";



                    /* Selected YES */

                    if (
                        answers[index] === true
                    ) {

                        yesButton.classList.add(
                            "selected"
                        );

                    }



                    /* Selected NO */

                    if (
                        answers[index] === false
                    ) {

                        noButton.classList.add(
                            "selected"
                        );

                    }



                    /* YES CLICK */

                    yesButton.addEventListener(
                        "click",
                        function () {

                            answers[index] =
                                true;


                            saveAnswers();

                        }
                    );



                    /* NO CLICK */

                    noButton.addEventListener(
                        "click",
                        function () {

                            answers[index] =
                                false;


                            saveAnswers();

                        }
                    );



                    buttons.appendChild(
                        yesButton
                    );


                    buttons.appendChild(
                        noButton
                    );


                    questionBox.appendChild(
                        questionText
                    );


                    questionBox.appendChild(
                        buttons
                    );


                    checklist.appendChild(
                        questionBox
                    );

                }
            );


            updateResult();

        }



        /* ================================
           SAVE ANSWERS
        ================================= */

        function saveAnswers() {

            localStorage.setItem(
                "taskAnswers",
                JSON.stringify(
                    answers
                )
            );


            renderQuestions();

        }



        /* ================================
           CALCULATE SCORE
        ================================= */

        function updateResult() {

            const total =
                questions.length;


            const answered =
                Object.keys(
                    answers
                ).length;


            const correct =
                Object.values(
                    answers
                ).filter(
                    answer =>
                        answer === true
                ).length;



            let percentage = 0;


            if (answered === total) {

                percentage =
                    Math.round(
                        (
                            correct /
                            total
                        ) * 100
                    );

            }



            /* Progress */

            document.getElementById(
                "percentage"
            ).textContent =
                `${percentage}%`;


            document.getElementById(
                "progress"
            ).style.width =
                `${percentage}%`;



            /* Result */

            document.getElementById(
                "resultPercentage"
            ).textContent =
                `${percentage}%`;


            document.getElementById(
                "scoreText"
            ).textContent =
                `Score: ${correct} / ${total}`;



            const message =
                document.getElementById(
                    "resultMessage"
                );



            if (answered < total) {

                message.textContent =
                    `Please answer ${
                        total - answered
                    } more question(s).`;

            }

            else if (percentage === 100) {

                message.textContent =
                    "this guy is a safe to share your information with 💪";

            }

            else if (percentage >= 80) {

                message.textContent =
                    "this guy is a safe to share your information with 💪";

            }

            else if (percentage >= 60) {

                message.textContent =
                    "This guy is mostly safe to share your information with, but be cautious ⚠️";

            }

            else {

                message.textContent =
                    "This guy is not safe to share your information with ❌";

            }

        }



        /* ================================
           RESET
        ================================= */

        document
            .getElementById("resetBtn")
            .addEventListener(
                "click",
                function () {

                    answers = {};


                    localStorage.removeItem(
                        "taskAnswers"
                    );


                    renderQuestions();

                }
            );



        /* ================================
           LOGOUT
        ================================= */

        document
            .getElementById("logoutBtn")
            .addEventListener(
                "click",
                function () {

                    localStorage.removeItem(
                        "isLoggedIn"
                    );


                    window.location.href =
                        "index.html";

                }
            );



        /* ================================
           START
        ================================= */

        renderQuestions();

    }

}
