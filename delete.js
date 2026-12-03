// «Заслон»: удаление аккаунта прямо на сайте.
// Вход в Unity Player Authentication по логину и паролю, потом одна из двух кнопок:
//   «Удалить все данные» - освободить ник (Cloud Code NickRegistry), удалить всех друзей и заявки (Friends); аккаунт остается;
//   «Удалить аккаунт» - то же самое и сам аккаунт.
// Пароль уходит только в Unity (HTTPS), страница его нигде не сохраняет.
(function () {
  "use strict";

  var PROJECT_ID = "36a4011e-dfe4-4e42-9647-0626ad7ff2c1";
  var AUTH = "https://player-auth.services.api.unity.com";
  var SOCIAL = "https://social.services.api.unity.com";
  var CLOUD_CODE = "https://cloud-code.services.api.unity.com/v1/projects/" + PROJECT_ID + "/scripts/NickRegistry";

  var T = {
    en: {
      buttonData: "Delete all my data", doneData: "All your data (nickname, friends, friend requests) has been deleted. The account itself remains; you will choose a new nickname in the game.",
      modes: "“Delete all my data” removes your nickname, friends and friend requests but keeps the login. “Delete my account” removes everything, including the login.",
      title: "Delete account now", intro: "Enter the login and password of your game account. The account is deleted immediately and cannot be restored.",
      login: "Login", password: "Password", confirm: "I understand that my account, nickname and friend list will be deleted forever.",
      button: "Delete my account", busy: "Deleting…", done: "Your account has been deleted.",
      wrong: "Wrong login or password.", unavailable: "Deletion by login is temporarily unavailable. Please use the e-mail request below.",
      network: "No connection to the server. Check your internet and try again.", error: "Something went wrong. Please use the e-mail request below.",
      empty: "Enter login and password.", tick: "Please tick the confirmation box.",
      quick: "Signed in with “Quick sign-in” (no password)? Delete the account in the game (Main menu → Profile) or send an e-mail request."
    },
    ru: {
      buttonData: "Удалить все мои данные", doneData: "Все ваши данные (ник, друзья, заявки в друзья) удалены. Сам аккаунт остался — в игре нужно будет выбрать новый ник.",
      modes: "«Удалить все мои данные» — удаляет ник, друзей и заявки, логин остаётся. «Удалить мой аккаунт» — удаляет всё, включая логин.",
      title: "Удалить аккаунт сейчас", intro: "Введите логин и пароль игрового аккаунта. Аккаунт удаляется сразу, восстановить его нельзя.",
      login: "Логин", password: "Пароль", confirm: "Я понимаю, что аккаунт, ник и список друзей будут удалены навсегда.",
      button: "Удалить мой аккаунт", busy: "Удаление…", done: "Ваш аккаунт удалён.",
      wrong: "Неверный логин или пароль.", unavailable: "Удаление по логину временно недоступно. Отправьте запрос по e-mail ниже.",
      network: "Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.", error: "Что-то пошло не так. Отправьте запрос по e-mail ниже.",
      empty: "Введите логин и пароль.", tick: "Поставьте галочку подтверждения.",
      quick: "Входили через «Быстрый вход» (без пароля)? Удалите аккаунт в игре (Главное меню → Профиль) или отправьте запрос по e-mail."
    },
    uk: {
      buttonData: "Видалити всі мої дані", doneData: "Усі ваші дані (нік, друзі, заявки в друзі) видалено. Сам обліковий запис залишився — у грі треба буде вибрати новий нік.",
      modes: "«Видалити всі мої дані» — видаляє нік, друзів і заявки, логін залишається. «Видалити мій обліковий запис» — видаляє все, включно з логіном.",
      title: "Видалити обліковий запис зараз", intro: "Введіть логін і пароль ігрового облікового запису. Його буде видалено одразу, відновити не можна.",
      login: "Логін", password: "Пароль", confirm: "Я розумію, що обліковий запис, нік і список друзів буде видалено назавжди.",
      button: "Видалити мій обліковий запис", busy: "Видалення…", done: "Ваш обліковий запис видалено.",
      wrong: "Неправильний логін або пароль.", unavailable: "Видалення за логіном тимчасово недоступне. Надішліть запит електронною поштою нижче.",
      network: "Немає зв'язку із сервером. Перевірте інтернет і спробуйте ще раз.", error: "Щось пішло не так. Надішліть запит електронною поштою нижче.",
      empty: "Введіть логін і пароль.", tick: "Поставте позначку підтвердження.",
      quick: "Входили через «Швидкий вхід» (без пароля)? Видаліть обліковий запис у грі (Головне меню → Профіль) або надішліть запит електронною поштою."
    },
    de: {
      buttonData: "Alle meine Daten löschen", doneData: "Alle Ihre Daten (Nickname, Freunde, Freundschaftsanfragen) wurden gelöscht. Das Konto selbst bleibt bestehen; im Spiel wählen Sie einen neuen Nickname.",
      modes: "„Alle meine Daten löschen“ entfernt Nickname, Freunde und Anfragen, der Benutzername bleibt. „Mein Konto löschen“ entfernt alles, auch den Benutzernamen.",
      title: "Konto jetzt löschen", intro: "Geben Sie Benutzername und Passwort Ihres Spielkontos ein. Das Konto wird sofort gelöscht und kann nicht wiederhergestellt werden.",
      login: "Benutzername", password: "Passwort", confirm: "Mir ist bewusst, dass Konto, Nickname und Freundesliste endgültig gelöscht werden.",
      button: "Mein Konto löschen", busy: "Wird gelöscht…", done: "Ihr Konto wurde gelöscht.",
      wrong: "Benutzername oder Passwort falsch.", unavailable: "Löschen per Anmeldung ist vorübergehend nicht verfügbar. Bitte nutzen Sie die E-Mail-Anfrage unten.",
      network: "Keine Verbindung zum Server. Prüfen Sie Ihr Internet und versuchen Sie es erneut.", error: "Etwas ist schiefgelaufen. Bitte nutzen Sie die E-Mail-Anfrage unten.",
      empty: "Bitte Benutzername und Passwort eingeben.", tick: "Bitte bestätigen Sie das Kästchen.",
      quick: "Mit „Schnellanmeldung“ (ohne Passwort) angemeldet? Löschen Sie das Konto im Spiel (Hauptmenü → Profil) oder senden Sie eine E-Mail-Anfrage."
    }
  };

  var lang = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (!T[lang]) lang = "en";

  var form = document.getElementById("delete-form");
  if (!form) return;
  var msg = document.getElementById("delete-msg");
  var buttons = form.querySelectorAll("button[data-mode]");

  function apply(code) {
    lang = code;
    var t = T[lang];
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t[el.getAttribute("data-t")]; });
    document.querySelectorAll(".pick button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  }
  document.querySelectorAll(".pick button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });
  apply(lang);

  function show(key, ok) {
    msg.textContent = T[lang][key];
    msg.className = "msg " + (ok ? "ok" : "bad");
  }

  async function call(url, method, headers, body) {
    var r = await fetch(url, { method: method, headers: headers, body: body ? JSON.stringify(body) : undefined });
    var text = await r.text();
    var data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
    return { status: r.status, ok: r.ok, data: data, text: text };
  }

  async function deleteFriends(token) {
    // все связи игрока: друзья, входящие и исходящие заявки, блокировки
    for (var round = 0; round < 20; round++) {
      var list = await call(SOCIAL + "/v1/relationships?limit=100&offset=0", "GET", { "Authorization": "Bearer " + token });
      if (!list.ok || !Array.isArray(list.data) || list.data.length === 0) return list.ok;
      for (var i = 0; i < list.data.length; i++) {
        var r = await call(SOCIAL + "/v1/relationships/" + encodeURIComponent(list.data[i].id), "DELETE", { "Authorization": "Bearer " + token });
        if (!r.ok) return false;
      }
    }
    return true;
  }

  function setBusy(on, mode) {
    buttons.forEach(function (b) {
      b.disabled = on;
      var key = b.getAttribute("data-mode") === "data" ? "buttonData" : "button";
      b.textContent = on && b.getAttribute("data-mode") === mode ? T[lang].busy : T[lang][key];
    });
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var mode = e.submitter && e.submitter.getAttribute("data-mode") === "data" ? "data" : "account";
    var login = form.login.value.trim();
    var password = form.password.value;
    if (!login || !password) { show("empty"); return; }
    if (!form.confirm.checked) { show("tick"); return; }

    setBusy(true, mode);
    msg.textContent = "";
    try {
      // 1. вход
      var signIn = await call(AUTH + "/v1/authentication/usernamepassword/sign-in", "POST",
        { "Content-Type": "application/json", "ProjectId": PROJECT_ID }, { username: login, password: password });
      if (!signIn.ok) {
        var detail = (signIn.data && (signIn.data.detail || signIn.data.title)) || signIn.text || "";
        show(/not available/i.test(detail) ? "unavailable" : signIn.status === 400 || signIn.status === 401 || signIn.status === 404 ? "wrong" : "error");
        return;
      }
      var token = signIn.data.idToken;
      var playerId = signIn.data.userId || (signIn.data.user && signIn.data.user.id);
      if (!token || !playerId) { show("error"); return; }

      // 2. освободить ник (если скрипт не выложен - не страшно)
      try {
        await call(CLOUD_CODE, "POST", { "Content-Type": "application/json", "Authorization": "Bearer " + token },
          { params: { action: "release" } });
      } catch (ignored) { /* ник останется занятым - на удаление аккаунта не влияет */ }

      // 3. друзья и заявки
      var friendsOk = await deleteFriends(token);

      if (mode === "data") {
        if (!friendsOk) { show("error"); return; }
        form.reset();
        show("doneData", true);
        return;
      }

      // 4. удалить аккаунт
      var del = await call(AUTH + "/v1/users/" + encodeURIComponent(playerId), "DELETE",
        { "Authorization": "Bearer " + token, "ProjectId": PROJECT_ID });
      if (!del.ok) { show("error"); return; }

      form.reset();
      show("done", true);
    } catch (err) {
      show("network");
    } finally {
      form.password.value = "";
      setBusy(false, mode);
    }
  });
})();
