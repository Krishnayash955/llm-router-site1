function analyze() {
let prompt = document.getElementById("prompt").value.toLowerCase();
let output = document.getElementById("output");

let complexity, model, cost, reason;

if (prompt.includes("code") || prompt.includes("algorithm")) {
complexity = "🔴 High";
model = "GPT-4";
cost = "High";
reason = "Coding / logical reasoning detected";
}
else if (prompt.length < 40) {
complexity = "🟢 Low";
model = "Gemini Flash / GPT-3.5";
cost = "Low";
reason = "Short & simple query";
}
else {
complexity = "🟡 Medium";
model = "Balanced Model";
cost = "Medium";
reason = "General-purpose query";
}

output.innerHTML = `     <b>🔍 Complexity:</b> ${complexity} <br>     <b>🤖 Selected Model:</b> ${model} <br>     <b>💰 Cost Level:</b> ${cost} <br>     <b>⚡ Reason:</b> ${reason}
  `;
}
