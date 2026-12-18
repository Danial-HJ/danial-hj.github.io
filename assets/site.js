(function () {
  var root = document.documentElement;
  var sw = document.querySelector(".sw");
  if (sw) {
    sw.addEventListener("click", function () {
      var light = root.getAttribute("data-mode") !== "light";
      if (light) { root.setAttribute("data-mode", "light"); } else { root.removeAttribute("data-mode"); }
      try {
        if (light) { localStorage.setItem("mode", "light"); } else { localStorage.removeItem("mode"); }
      } catch (e) {}
    });
  }
  var form = document.querySelector("form.msg");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var note = form.querySelector(".status");
      var say = form.dataset;
      var url = form.getAttribute("action");
      if (!url) { note.textContent = say.off; return; }
      note.textContent = say.sending;
      fetch(url, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success !== false; });
        })
        .then(function (ok) {
          if (!ok) { throw new Error("not sent"); }
          form.reset();
          note.textContent = say.ok;
        })
        .catch(function () {
          note.textContent = say.fail;
        });
    });
  }
})();
