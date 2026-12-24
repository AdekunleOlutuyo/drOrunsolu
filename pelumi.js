let page = 0,
  answer = "";
const ids = ["p1", "p2", "p3", "p4", "p5"];
function show(n) {
  page = Math.max(0, Math.min(4, n));
  ids.forEach((id, i) =>
    document.getElementById(id).classList.toggle("active", i === page),
  );
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function next() {
  show(page + 1);
}
function prev() {
  show(page - 1);
}
function choose(a) {
  answer = a;
  document.getElementById("modalTitle").textContent = a.startsWith("YES")
    ? "Aww, one last thing…"
    : "Thank you for being honest.";
  document.getElementById("modalCopy").textContent = a.startsWith("YES")
    ? "I have a big smile right now. Leave your email so I can receive your answer properly."
    : "Please leave your email so I can receive your response. No pressure, and thank you for hearing me out.";
  document.getElementById("status").textContent = "";
  document.getElementById("sendBtn").disabled = false;
  document.getElementById("sendBtn").textContent = "Send my answer";
  document.getElementById("overlay").classList.add("show");
  setTimeout(() => document.getElementById("herEmail").focus(), 100);
}
function closeModal() {
  document.getElementById("overlay").classList.remove("show");
}
function celebrate() {
  const symbols = ["💗", "💕", "❤️", "✨", "🌸"];
  for (let i = 0; i < 48; i++) {
    const e = document.createElement("span");
    e.className = "confetti";
    e.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    e.style.left = Math.random() * 100 + "vw";
    e.style.animationDelay = Math.random() * 0.8 + "s";
    e.style.fontSize = 16 + Math.random() * 18 + "px";
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 4500);
  }
}
document
  .getElementById("responseForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const btn = document.getElementById("sendBtn"),
      status = document.getElementById("status");
    btn.disabled = true;
    btn.textContent = "Sending…";
    status.textContent = "Sending your answer…";
    const payload = {
      email: document.getElementById("herEmail").value.trim(),
      response: answer,
      _subject: "A response from Dr. ❤️",
      _template: "table",
      _captcha: "false",
    };
    try {
      const r = await fetch(
        "https://formsubmit.co/ajax/50e2476eac6545585427d379f20b5e49",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
      const d = await r.json();
      if (!r.ok || d.success === false) throw new Error();
      closeModal();
      if (answer.startsWith("YES")) {
        celebrate();
        document.getElementById("p5").innerHTML =
          '<div class="success"><div class="eyebrow">I am smiling so hard right now</div><div class="big-heart">🥹❤️</div><h2>Hi, girlfriend.</h2><p>Well… this just made my day. I cannot wait to make more memories with you, Dr.</p><p>Thank you for choosing us. 💗</p></div>';
      } else {
        document.getElementById("p5").innerHTML =
          '<div class="success"><div class="eyebrow">Your answer has been received</div><div class="big-heart">🤍</div><h2>Thank you, Dr.</h2><p>I appreciate you being honest with me. Take the time and space you need — no pressure, okay?</p><p>Regardless, I’m glad our paths crossed. 💗</p></div>';
      }
      show(4);
    } catch (err) {
      status.textContent =
        "Sorry, that did not go through. Please check your connection and try again.";
      btn.disabled = false;
      btn.textContent = "Try sending again";
    }
  });
