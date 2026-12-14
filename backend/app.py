
from flask import Flask, jsonify, request
import ast
import json
import subprocess
import os
import re
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({
        "message": "CodeReview AI Backend is running!"
    })


@app.route("/review", methods=["POST"])
def review_code():
    data = request.get_json()

    code = data.get("code", "")
    language = data.get("language", "")

    issues = []

    if language == "python":
        try:
            ast.parse(code)
        except SyntaxError as error:
            issues.append(
                f"Syntax error on line {error.lineno}: {error.msg}"
            )

        if not issues:
            if "def " in code and ":" not in code:
                issues.append("Possible missing colon in function definition.")

            if "print(" in code and ")" not in code:
                issues.append("Possible missing closing bracket in print statement.")

            if "input(" in code and ")" not in code:
                issues.append("Possible missing closing bracket in input statement.")

            lines = code.splitlines()

            for line in lines:
                if "=" in line and "==" not in line:
                    variable = line.split("=")[0].strip()

                    if variable.isidentifier() and code.count(variable) == 1:
                        issues.append(
                            f"Variable '{variable}' may be unused."
                        )

  
    
    if language == "javascript":
       
       
        node_script = """
const acorn = require("acorn");
const eslintScope = require("eslint-scope");
const { KEYS } = require("eslint-visitor-keys");

let code = "";

process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => code += chunk);

process.stdin.on("end", () => {
    try {
       const ast = acorn.parse(code, {
    ecmaVersion: "latest",
    sourceType: "script",
    ranges: true
});

        const scopeManager = eslintScope.analyze(ast, {
            ecmaVersion: 2022,
            sourceType: "script",
            childVisitorKeys: KEYS
        });

        const unusedVariables = [];

        for (const scope of scopeManager.scopes) {
            for (const variable of scope.variables) {
                const isDeclaredVariable = variable.defs.some(
    def => def.type === "Variable" || def.type === "Parameter"
);

                const isUsed = variable.references.some(
                    reference => reference.isRead()
                );

                if (isDeclaredVariable && !isUsed) {
                    unusedVariables.push(variable.name);
                }
            }
        }

        console.log(JSON.stringify({
            valid: true,
            unusedVariables: unusedVariables
        }));

    } catch (error) {
        console.log(JSON.stringify({
            valid: false,
            line: error.loc ? error.loc.line : null,
            message: error.message
        }));
    }
});
        """


        result = subprocess.run(
            ["node", "-e", node_script],
            input=code,
            text=True,
            capture_output=True,
            cwd=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        )

        if result.returncode != 0:
            issues.append(
                f"JavaScript parser error: {result.stderr}"
            )
        else:
            syntax_result = json.loads(result.stdout)

            if not syntax_result["valid"]:
                issues.append(
                    f"Syntax error on line {syntax_result['line']}: "
                    f"{syntax_result['message']}"
                )
            else:
                for variable in syntax_result["unusedVariables"]:
                    issues.append(
                        f"Variable '{variable}' is declared but never used."
                    )

        if "var " in code:
            issues.append("Consider using let or const instead of var.")

    if issues:
        status = "warning"
    else:
        status = "success"
        issues.append("No basic issues detected!")


    score = max(
        0,
        100 - (len(issues) - (1 if status == "success" else 0)) * 20
    )
    return jsonify({
        "issues": issues,
        "status": status,
        "score": score
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
