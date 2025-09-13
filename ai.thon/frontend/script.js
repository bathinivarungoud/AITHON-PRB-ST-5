document.addEventListener("DOMContentLoaded", () => {
    const codeInput = document.getElementById("codeInput");
    const analyzeBtn = document.getElementById("analyzeBtn");
    const analysisResult = document.getElementById("analysisResult");

    const debugBtn = document.getElementById("debugBtn");
    const debugResult = document.getElementById("debugResult");

    const difficultySelect = document.getElementById("difficultySelect");
    const generateExerciseBtn = document.getElementById("generateExerciseBtn");
    const exerciseResult = document.getElementById("exerciseResult");

    const prevStepBtn = document.getElementById("prevStepBtn");
    const nextStepBtn = document.getElementById("nextStepBtn");
    const tutorialContent = document.getElementById("tutorialContent");

    let currentStep = 1;

    analyzeBtn.addEventListener("click", () => {
        const code = codeInput.value;
        fetch("/analyze_code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
        })
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                analysisResult.textContent = "Error: " + data.error;
            } else {
                analysisResult.textContent = "Functions: " + data.functions.join(", ") + "\\n" +
                                             "Classes: " + data.classes.join(", ") + "\\n" +
                                             data.message;
            }
        })
        .catch(err => {
            analysisResult.textContent = "Error: " + err.message;
        });
    });

    debugBtn.addEventListener("click", () => {
        const code = codeInput.value;
        fetch("/debug_code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
        })
        .then(res => res.json())
        .then(data => {
            if (data.error_type) {
                debugResult.textContent = data.error_type + ": " + data.message;
                if (data.line) {
                    debugResult.textContent += " at line " + data.line;
                }
                if (data.traceback) {
                    debugResult.textContent += "\\nTraceback:\\n" + data.traceback;
                }
            } else {
                debugResult.textContent = data.message;
            }
        })
        .catch(err => {
            debugResult.textContent = "Error: " + err.message;
        });
    });

    generateExerciseBtn.addEventListener("click", () => {
        const difficulty = difficultySelect.value;
        fetch("/generate_exercise", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ difficulty }),
        })
        .then(res => res.json())
        .then(data => {
            exerciseResult.textContent = data.exercise || "No exercise available.";
        })
        .catch(err => {
            exerciseResult.textContent = "Error: " + err.message;
        });
    });

    function loadTutorialStep(step) {
        fetch("/tutorial_step?step=" + step)
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                tutorialContent.textContent = data.error;
            } else {
                tutorialContent.textContent = "Step " + data.step + ": " + data.content;
            }
        })
        .catch(err => {
            tutorialContent.textContent = "Error: " + err.message;
        });
    }

    prevStepBtn.addEventListener("click", () => {
        if (currentStep > 1) {
            currentStep--;
            loadTutorialStep(currentStep);
        }
    });

    nextStepBtn.addEventListener("click", () => {
        currentStep++;
        loadTutorialStep(currentStep);
    });

    // Load first tutorial step on page load
    loadTutorialStep(currentStep);
});
