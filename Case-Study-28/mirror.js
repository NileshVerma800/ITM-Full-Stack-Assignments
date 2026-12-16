(function () {
  const out = document.getElementById("output");
  const write = (text, cls) => {
    const line = document.createElement("div");
    line.className = "line " + (cls || "");
    line.textContent = text;
    out.appendChild(line);
  };
  const original = console.log;
  console.log = (...args) => {
    original(...args);
    write(args.map(String).join(" "));
  };
  window.addEventListener("error", (e) => {
    write(e.error ? "Uncaught " + e.error.name + ": " + e.error.message : "Uncaught error: open the page with Live Server, or see the browser console", "error");
  });
})();
