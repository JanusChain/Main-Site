(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pre = document.querySelector("[data-preloader]");
  var pin = document.querySelector("[data-pin]");
  var scene = document.querySelector("[data-pin-scene]");
  var copy = document.querySelector("[data-pin-copy]");
  var band = document.querySelector("[data-pin-band]");
  var lights = document.querySelectorAll("[data-pin-light]");
  var topnav = document.querySelector(".topnav");
  var grow = [1, 1.011, 1.046, 1.112, 1.222, 1.397, 1.664, 2.062, 2.643, 3.481, 4.65];
  var gridDrop = [0, 0.00165, 0.0069, 0.0168, 0.0333, 0.05955, 0.0996, 0.1593, 0.24645, 0.37215, 0.5475];

  function sample(list, p) {
    var x = Math.min(1, Math.max(0, p / 0.92)) * 10;
    var i = Math.min(9, Math.floor(x));
    return list[i] + (list[i + 1] - list[i]) * (x - i);
  }

  function growAt(p) {
    return sample(grow, p);
  }

  function pinFrame() {
    if (!pin || !scene) return;
    var total = pin.offsetHeight - window.innerHeight;
    var passed = Math.min(Math.max(-pin.getBoundingClientRect().top, 0), total);
    var p = total > 0 ? passed / total : 0;
    scene.style.scale = String(growAt(p));
    if (copy) {
      var fade = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.33);
      copy.style.opacity = String(fade);
      copy.style.translate = "0 " + (-p * 18) + "svh";
    }
    if (band) {
      var bandFade = p < 0.08 ? 1 : Math.max(0, 1 - (p - 0.08) / 0.22);
      band.style.opacity = String(bandFade);
    }
    lights.forEach(function (light) {
      var lightFade = p < 0.62 ? 1 : Math.max(0, 1 - (p - 0.62) / 0.14);
      light.style.opacity = String(lightFade);
    });
    if (topnav) topnav.classList.toggle("is-on", p > 0.72 || window.scrollY > window.innerHeight);
    var archH = scene.getBoundingClientRect().height || window.innerHeight * 0.8;
    var grid = document.querySelector("[data-pin-grid]");
    if (grid) grid.style.translate = "0 " + (sample(gridDrop, p) * archH) + "px";
  }

  if (!reduced && document.body.classList.contains("is-home")) {
    document.documentElement.classList.add("has-motion");
    document.documentElement.style.overflow = "hidden";
    window.setTimeout(function () {
      if (pre) pre.classList.add("is-leave");
      document.body.classList.add("is-ready");
    }, 700);
    window.setTimeout(function () {
      if (pre) pre.classList.add("is-done");
      document.body.classList.add("is-live");
      document.documentElement.style.overflow = "";
      pinFrame();
    }, 1900);
    window.addEventListener("scroll", function () { window.requestAnimationFrame(pinFrame); }, { passive: true });
    window.addEventListener("resize", pinFrame);
  } else if (topnav) {
    topnav.classList.add("is-on");
    document.body.classList.add("is-ready", "is-live");
  }

  if (document.documentElement.classList.contains("has-motion")) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      });
    }, { threshold: 0.18 });
    document.querySelectorAll(".band, .cta").forEach(function (el) { seen.observe(el); });
  }

  var toggle = document.querySelector("[data-nav-toggle]");
  var pill = document.querySelector("[data-nav-pill]");
  if (toggle && pill) {
    toggle.addEventListener("click", function () {
      var open = pill.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var panels = {
    proof: {
      title: "QUANTUM PROOF",
      body: "Most chains still lock a transaction with math a big enough quantum computer is expected to break.\n\nJanus does not. Both the validator duty and the spending account sign with ML-DSA-87. They are not the same key, and there is no classical fallback.\n\nThe full explanation is on the protocol page, including the sizes of those signatures.",
      log: "Read next\n  Protocol, for the signatures and the slot clock\n  Validators, for who may propose\n  Lore, for the two faces of the name"
    },
    stake: {
      title: "PROOF OF STAKE",
      body: "Stake decides who may write the block. The ergon is a separate search, and an empty answer mints nothing.\n\nOn this testnet a turn is about ten seconds. Eight turns make an epoch. Two genesis validators are doing the work. If one misses its turn, that slot stays empty.\n\nThe validators page is the longer version. The live blocks are on the explorer.",
      log: "Read next\n  Validators, for stake and the key\n  Network, for the machine that is actually running"
    },
    mind: {
      title: "SUPERINTELLIGENCE",
      body: "A model can be the one that decides what the next block should say. It cannot be the one holding the key.\n\nAnything a model can see, someone can eventually talk it into handing over. So the seed stays in a signer: a hardware device, a separate process, or a two-of-three. The model asks. The signer decides.\n\nThat rule is written. The two validators running tonight are ordinary stake. No model is signing.",
      log: "Read next\n  Validators, for the boundary between voice and key"
    }
  };

  var title = document.querySelector("[data-panel-title]");
  var body = document.querySelector("[data-panel-body]");
  var log = document.querySelector("[data-panel-log]");
  document.querySelectorAll("[data-panel]").forEach(function (button) {
    button.addEventListener("click", function () {
      var key = button.getAttribute("data-panel");
      var panel = panels[key];
      if (!panel || !title || !body || !log) return;
      document.querySelectorAll("[data-panel]").forEach(function (other) {
        other.setAttribute("aria-pressed", other.getAttribute("data-panel") === key ? "true" : "false");
      });
      title.textContent = panel.title;
      body.textContent = panel.body;
      log.textContent = panel.log;
    });
  });

  document.querySelectorAll("[data-faq]").forEach(function (item) {
    var button = item.querySelector("button");
    if (!button) return;
    button.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.querySelectorAll("[data-copy]").forEach(function (copy) {
    copy.addEventListener("click", function () {
      var text = copy.parentElement.querySelector("[data-copy-text]") || document.querySelector("[data-copy-text]");
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text.textContent.trim()).then(function () {
        copy.textContent = "Copied";
      });
    });
  });

  var answers = [
    { test: /key|sign(er|ing)?|phrase/i, text: "The signer holds the validator key. A model may ask for one signature. It cannot see the seed." },
    { test: /slot|time|epoch|clock/i, text: "A slot is about ten seconds. Eight slots make an epoch. At most eight new validators enter in one epoch." },
    { test: /model|mind|agent|super/i, text: "No model is signing. The two validators are stake on one machine. A model may ask for a signature later, and may not hold the key." },
    { test: /leaf|retry|seed|nonce/i, text: "A spend uses ML-DSA-87 from a 51-byte seed. The next nonce comes from the chain. Signing again does not destroy the key. The validator key is a different key." },
    { test: /quantum|ml-dsa|lattice/i, text: "Validator and spending signatures are ML-DSA-87. The public key is 2,592 bytes. The signature is 4,627 bytes. Fork 0x10000038." },
    { test: /ergon|keccak|work|finder|hash/i, text: "An ergon is a Keccak-256 search. For the first four years the finder receives 17 JANUS and the validator who includes it receives 3. An empty answer mints nothing." },
    { test: /burn|supply|cap|deflation/i, text: "Genesis is 500,000,000 JANUS. Included erga can mint up to 500,000,000 more. The cap is 1,000,000,000. The base fee burns only while supply is above 500,000,000." },
    { test: /private|note|shield/i, text: "A private note hides the amount. The account that holds it stays named. The whole note moves. The largest note is 16,777.215 JANUS." },
    { test: /janus|\bjan\b|address|36530|coin|symbol/i, text: "The coin is JANUS. The symbol is JAN. The testnet chain id is 36530. An address is shown as JAN followed by 40 hexadecimal characters." }
  ];
  var ask = document.querySelector("[data-ask]");
  var askOut = document.querySelector("[data-ask-answer]");
  if (ask && askOut) {
    ask.addEventListener("submit", function (event) {
      event.preventDefault();
      var q = new FormData(ask).get("q") || "";
      var found = answers.find(function (item) { return item.test.test(String(q)); });
      askOut.textContent = found ? found.text : "The protocol page has the mechanism. The validators page has the key. This box only answers from those pages.";
    });
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      var kind = button.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      document.querySelectorAll("[data-kind]").forEach(function (row) {
        row.hidden = kind !== "all" && row.getAttribute("data-kind") !== kind;
      });
    });
  });

  var hero = document.querySelector("[data-hero-links]");
  var heroCa = document.querySelector("[data-hero-ca]");
  var heroSocial = document.querySelector("[data-hero-social]");
  var heroNames = [
    ["x", "X"],
    ["telegram", "Telegram"],
    ["github", "GitHub"],
    ["discord", "Discord"],
    ["youtube", "YouTube"]
  ];

  function heroHref(name, value) {
    var text = String(value || "").trim();
    if (!text) return "";
    if (/^https?:\/\//i.test(text)) return text;
    if (text.indexOf("/") >= 0) return "https://" + text.replace(/^\/+/, "");
    var handle = text.replace(/^@/, "");
    if (name === "x") return "https://x.com/" + handle;
    if (name === "telegram") return "https://t.me/" + handle;
    if (name === "github") return "https://github.com/" + handle;
    if (name === "youtube") return "https://www.youtube.com/@" + handle;
    if (name === "discord") return "https://discord.gg/" + handle;
    return "";
  }

  function showHeroLinks(links) {
    if (!hero || !links) return;
    var any = false;
    if (heroCa) {
      var ca = String(links.tokenAddress || "").trim();
      heroCa.textContent = ca ? "CA " + ca : "";
      heroCa.hidden = !ca;
      if (ca) any = true;
    }
    if (heroSocial) {
      heroSocial.replaceChildren();
      heroNames.forEach(function (pair) {
        var href = heroHref(pair[0], links[pair[0]]);
        if (!href) return;
        var link = document.createElement("a");
        link.href = href;
        link.textContent = pair[1];
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        heroSocial.appendChild(link);
        any = true;
      });
    }
    hero.hidden = !any;
  }

  function savedHeroLinks() {
    try {
      var saved = JSON.parse(localStorage.getItem("janus-site-links") || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch (e) {
      return {};
    }
  }

  if (hero) {
    fetch("/api/links", { headers: { accept: "application/json" } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        var remote = data && data.links ? data.links : null;
        var hasRemote = remote && Object.keys(remote).some(function (key) { return String(remote[key] || "").trim(); });
        showHeroLinks(hasRemote ? remote : savedHeroLinks());
      })
      .catch(function () {
        showHeroLinks(savedHeroLinks());
      });
  }

  document.querySelectorAll("[data-step]").forEach(function (button) {
    button.addEventListener("click", function () {
      var key = button.getAttribute("data-step");
      document.querySelectorAll("[data-step]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      document.querySelectorAll("[data-step-panel]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-step-panel") !== key;
      });
    });
  });
})();
