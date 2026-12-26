(function initInquiryForm() {
  var form = document.getElementById("inquiry-form");
  if (!form) return;

  var errorEl = document.getElementById("inquiry-error");
  var resultEl = document.getElementById("inquiry-result");
  var copyEl = document.getElementById("inquiry-copy");
  var mailtoEl = document.getElementById("inquiry-mailto");
  var toAddress = "hyc6999@gmail.com";

  function fieldValue(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || "").trim() : "";
  }

  function selectedMode() {
    var checked = form.querySelector('input[name="mode"]:checked');
    return checked ? String(checked.value || "").trim() : "";
  }

  function showError(message) {
    if (!errorEl) return;
    errorEl.hidden = false;
    errorEl.textContent = message;
  }

  function clearError() {
    if (!errorEl) return;
    errorEl.hidden = true;
    errorEl.textContent = "";
  }

  function buildMail(data) {
    var subject = "[" + data.type + "] " + data.name;
    var body = [
      "문의 종류: " + data.type,
      "이름: " + data.name,
      "연락처: " + data.contact,
      "대상: " + data.audience,
      "진행 방식: " + data.mode,
      "문의 내용:",
      data.message
    ].join("\n");
    var href =
      "mailto:" +
      toAddress +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    return { subject: subject, body: body, href: href };
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var data = {
      type: fieldValue("inquiry-type"),
      name: fieldValue("inquiry-name"),
      contact: fieldValue("inquiry-contact"),
      audience: fieldValue("inquiry-audience"),
      mode: selectedMode(),
      message: fieldValue("inquiry-message")
    };

    if (!data.type || !data.name || !data.contact || !data.audience || !data.mode || !data.message) {
      showError("필수 항목을 모두 입력해 주세요.");
      return;
    }

    var mail = buildMail(data);
    if (resultEl) resultEl.hidden = false;
    if (copyEl) {
      copyEl.value =
        "받는 사람: " +
        toAddress +
        "\n제목: " +
        mail.subject +
        "\n\n" +
        mail.body;
    }
    if (mailtoEl) mailtoEl.setAttribute("href", mail.href);

    window.location.href = mail.href;
  });
})();
