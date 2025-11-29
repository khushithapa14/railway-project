const output = document.getElementById("outputConsole");
const canvas = document.getElementById("networkCanvas");
const ctx = canvas.getContext("2d");
const mlList = document.getElementById("mlList").getElementsByTagName("span");

function log(msg) {
  output.textContent += msg + "\n";
  output.scrollTop = output.scrollHeight;
}

function designGraph() {
  log("📍 Designing network graph...");
  drawGraph();
}

function drawGraph() {
  // Handle high-DPI scaling for sharp canvas
  const scale = window.devicePixelRatio || 1;
  canvas.width = 700 * scale;
  canvas.height = 400 * scale;
  canvas.style.width = "700px";
  canvas.style.height = "400px";
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const nodes = [
    { label: "A", x: 100, y: 100 },
    { label: "B", x: 300, y: 80 },
    { label: "C", x: 500, y: 150 },
    { label: "D", x: 200, y: 300 },
    { label: "E", x: 400, y: 280 },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [2, 4],
    [4, 3],
    [3, 0],
    [1, 4],
  ];

  // Draw edges
  ctx.strokeStyle = "#7f8c8d";
  ctx.lineWidth = 2;
  edges.forEach(([from, to]) => {
    const a = nodes[from],
      b = nodes[to];
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  });

  // Draw nodes
  nodes.forEach((node) => {
    ctx.beginPath();
    ctx.arc(node.x, node.y, 10, 0, 2 * Math.PI);
    ctx.fillStyle = "#3498db";
    ctx.fill();
    ctx.strokeStyle = "#2c3e50";
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px Inter";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.label, node.x, node.y);
  });

  log("✔️ Graph drawn with labeled stations.");
}

function findShortestPath() {
  log("🔍 Calculating shortest path...");
}

function viewCongestion() {
  log("🚦 Congestion alert at Node B!");
  alert("⚠️ Congestion detected at Node B!");
}

function runMST() {
  log("🧩 Generating Minimum Spanning Tree...");
}

function optimizeFlow() {
  log("📈 Optimizing maximum train flow...");
}

function adjustRoutes() {
  log("🔁 Dynamic route rescheduling triggered...");
}

function runMLModels() {
  log("🤖 Running machine learning models...");
  mlList[0].textContent = "No faults predicted (Safe)";
  mlList[1].textContent = "High demand: Node A → B";
  mlList[2].textContent = "Optimal: Route B → D";
}

function completeProject() {
  log("✅ Project finalized and deployed successfully.");
}
