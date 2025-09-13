from flask import Flask, request, jsonify
import ast
import traceback

app = Flask(__name__)

def analyze_code(code):
    """
    Analyze the code and provide explanation of its structure.
    """
    try:
        tree = ast.parse(code)
        # Simple explanation: list function and class names
        functions = [node.name for node in ast.walk(tree) if isinstance(node, ast.FunctionDef)]
        classes = [node.name for node in ast.walk(tree) if isinstance(node, ast.ClassDef)]
        explanation = {
            "functions": functions,
            "classes": classes,
            "message": "Code parsed successfully."
        }
        return explanation
    except Exception as e:
        return {"error": str(e)}

def debug_code(code):
    """
    Try to compile the code and catch syntax errors or exceptions.
    """
    try:
        compile(code, "<string>", "exec")
        return {"message": "No syntax errors detected."}
    except SyntaxError as e:
        return {
            "error_type": "SyntaxError",
            "message": e.msg,
            "line": e.lineno,
            "offset": e.offset,
            "text": e.text.strip() if e.text else ""
        }
    except Exception as e:
        tb = traceback.format_exc()
        return {
            "error_type": type(e).__name__,
            "message": str(e),
            "traceback": tb
        }

def generate_exercise(difficulty):
    """
    Generate a simple programming exercise based on difficulty.
    """
    exercises = {
        "easy": "Write a function that returns the sum of two numbers.",
        "medium": "Write a function that checks if a string is a palindrome.",
        "hard": "Write a function that sorts a list of dictionaries by a given key."
    }
    return {"exercise": exercises.get(difficulty.lower(), "Difficulty level not recognized.")}

tutorial_steps = [
    "Step 1: Understand the problem statement.",
    "Step 2: Plan your approach.",
    "Step 3: Write the code.",
    "Step 4: Test your code.",
    "Step 5: Debug and optimize."
]

@app.route('/analyze_code', methods=['POST'])
def analyze_code_endpoint():
    data = request.get_json()
    code = data.get("code", "")
    result = analyze_code(code)
    return jsonify(result)

@app.route('/debug_code', methods=['POST'])
def debug_code_endpoint():
    data = request.get_json()
    code = data.get("code", "")
    result = debug_code(code)
    return jsonify(result)

@app.route('/generate_exercise', methods=['POST'])
def generate_exercise_endpoint():
    data = request.get_json()
    difficulty = data.get("difficulty", "easy")
    result = generate_exercise(difficulty)
    return jsonify(result)

@app.route('/tutorial_step', methods=['GET'])
def tutorial_step_endpoint():
    step = request.args.get("step", 1, type=int)
    if 1 <= step <= len(tutorial_steps):
        return jsonify({"step": step, "content": tutorial_steps[step-1]})
    else:
        return jsonify({"error": "Invalid step number."})

if __name__ == '__main__':
    app.run(debug=True)
