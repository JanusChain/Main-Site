(function () {
  var ADMIN = "0x4526505298ca44ffbc95df617a72786c37e41d74";
  var LINK_KEY = "janus-site-links";
  var DONE_KEY = "janus-site-done";
  var login = document.querySelector("[data-admin-login]");
  var desk = document.querySelector("[data-admin-desk]");
  var loginNote = document.querySelector("[data-admin-login-note]");
  var picker = document.querySelector("[data-wallet-picker]");
  var list = document.querySelector("[data-post-list]");
  var search = document.querySelector("[data-post-search]");
  var form = document.querySelector("[data-admin-links]");
  var linkNote = document.querySelector("[data-admin-links-note]");
  var found = [];
  var tab = "marketing";

  function showLogin(text, bad) {
    if (!loginNote) return;
    loginNote.hidden = !text;
    loginNote.textContent = text || "";
    loginNote.classList.toggle("bad", Boolean(bad));
  }

  function signedIn(yes) {
    if (login) login.hidden = yes;
    if (desk) desk.hidden = !yes;
  }

  function links() {
    try {
      var saved = JSON.parse(localStorage.getItem(LINK_KEY) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch (e) {
      return {};
    }
  }

  function done() {
    try {
      var saved = JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (e) {
      return [];
    }
  }

  function saveDone(ids) {
    localStorage.setItem(DONE_KEY, JSON.stringify(ids));
  }

  function fillLinks() {
    if (!form) return;
    var saved = links();
    Array.prototype.forEach.call(form.elements, function (field) {
      if (field.name && saved[field.name]) field.value = saved[field.name];
    });
  }

  function remember(detail) {
    if (!detail || !detail.provider || !detail.info) return;
    if (found.some(function (item) { return item.info.uuid === detail.info.uuid; })) return;
    found.push(detail);
    paintWallets();
  }

  window.addEventListener("eip6963:announceProvider", function (event) {
    remember(event.detail);
  });
  window.dispatchEvent(new Event("eip6963:requestProvider"));
  if (window.ethereum) {
    remember({
      info: { uuid: "injected", name: window.ethereum.isMetaMask ? "MetaMask" : "Browser wallet", icon: "" },
      provider: window.ethereum,
    });
  }
  setTimeout(paintWallets, 400);

  function paintWallets() {
    if (!picker) return;
    picker.replaceChildren();
    if (!found.length) {
      var empty = document.createElement("p");
      empty.textContent = "No wallet extension was found in this browser.";
      picker.appendChild(empty);
      return;
    }
    found.forEach(function (detail) {
      var button = document.createElement("button");
      button.className = "btn";
      button.type = "button";
      button.textContent = detail.info.name || "Wallet";
      button.addEventListener("click", function () { connect(detail.provider, button); });
      picker.appendChild(button);
    });
  }

  function connect(provider, button) {
    showLogin("Waiting for the wallet.", false);
    if (button) button.disabled = true;
    provider.request({ method: "eth_requestAccounts" })
      .then(function (accounts) {
        var address = (accounts && accounts[0] ? accounts[0] : "").toLowerCase();
        if (address !== ADMIN) {
          showLogin("This wallet is not the operator.", true);
          return null;
        }
        return provider.request({
          method: "personal_sign",
          params: ["Sign in to the Janus site.", address],
        });
      })
      .then(function (signature) {
        if (!signature) return;
        signedIn(true);
        showLogin("", false);
        fillLinks();
        render();
      })
      .catch(function (error) {
        showLogin(error && error.message ? error.message : "The wallet did not connect.", true);
      })
      .then(function () {
        if (button) button.disabled = false;
      });
  }

  function posts() {
    return Array.isArray(window.JANUS_POSTS) ? window.JANUS_POSTS : [];
  }

  function render() {
    if (!list) return;
    var query = (search && search.value ? search.value : "").trim().toLowerCase();
    var finished = done();
    var rows = posts().filter(function (post) {
      var complete = finished.indexOf(post.id) !== -1;
      if (tab === "completed") return complete;
      if (complete || post.kind !== tab) return false;
      if (!query) return true;
      return (post.title + "\n" + post.text).toLowerCase().indexOf(query) !== -1;
    });
    list.replaceChildren();
    if (!rows.length) {
      var empty = document.createElement("p");
      empty.textContent = tab === "completed" ? "Nothing is marked complete." : "No drafts match.";
      list.appendChild(empty);
      return;
    }
    rows.forEach(function (post) {
      var card = document.createElement("article");
      card.className = "desk-post";
      var title = document.createElement("h3");
      title.textContent = post.title;
      var body = document.createElement("p");
      body.textContent = post.text;
      var actions = document.createElement("div");
      actions.className = "desk-actions";
      var copy = document.createElement("button");
      copy.className = "btn solid";
      copy.type = "button";
      copy.textContent = "Copy";
      copy.addEventListener("click", function () {
        var payload = post.title + "\n\n" + post.text;
        navigator.clipboard.writeText(payload).then(function () {
          copy.textContent = "Copied";
          setTimeout(function () { copy.textContent = "Copy"; }, 1200);
        });
      });
      var mark = document.createElement("button");
      mark.className = "btn";
      mark.type = "button";
      mark.textContent = tab === "completed" ? "Move back" : "Mark complete";
      mark.addEventListener("click", function () {
        var ids = done().filter(function (id) { return id !== post.id; });
        if (tab !== "completed") ids.push(post.id);
        saveDone(ids);
        render();
      });
      actions.appendChild(copy);
      actions.appendChild(mark);
      card.appendChild(title);
      card.appendChild(body);
      card.appendChild(actions);
      list.appendChild(card);
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var saved = {};
      Array.prototype.forEach.call(form.elements, function (field) {
        if (field.name) saved[field.name] = field.value.trim();
      });
      localStorage.setItem(LINK_KEY, JSON.stringify(saved));
      if (linkNote) {
        linkNote.hidden = false;
        linkNote.textContent = "Saved in this browser.";
      }
    });
  }

  document.querySelectorAll("[data-tab]").forEach(function (button) {
    button.addEventListener("click", function () {
      tab = button.getAttribute("data-tab");
      document.querySelectorAll("[data-tab]").forEach(function (other) {
        other.classList.toggle("solid", other === button);
      });
      render();
    });
  });
  if (search) search.addEventListener("input", render);
})();
