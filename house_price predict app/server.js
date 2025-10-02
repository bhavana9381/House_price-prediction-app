const express = require("express");
const bodyParser = require("body-parser");
const { spawn } = require("child_process");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // for frontend files

// API to run C++ linear regression
app.post("/predict", (req, res) => {
    const xVals = req.body.x.split(",").map(Number);
    const yVals = req.body.y.split(",").map(Number);
    const testX = parseFloat(req.body.testx);

    // Prepare input for C++ program
    let inputData = `${xVals.length}\n`;
    for (let i = 0; i < xVals.length; i++) {
        inputData += `${xVals[i]} ${yVals[i]}\n`;
    }
    inputData += `${testX}\n`;

    // Spawn C++ process
    const cpp = spawn("./linear_regression");

    let output = "";
    cpp.stdout.on("data", (data) => {
        output += data.toString();
    });

    cpp.stderr.on("data", (data) => {
        console.error(`Error: ${data}`);
    });

    cpp.on("close", () => {
        res.send({ prediction: output.trim() });
    });

    // Send input to C++
    cpp.stdin.write(inputData);
    cpp.stdin.end();
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
