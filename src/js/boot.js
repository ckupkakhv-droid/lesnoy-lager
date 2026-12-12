/* Лесной Лагерь — загрузочный скрипт.
 * 1) Держит основную тему оформления (styles/theme.css, id="ll-modern-ui") последней
 *    в <head>: стили, которые игра добавляет во время работы, вставляются перед ней,
 *    поэтому тема всегда имеет приоритет.
 * 2) Показывает понятное сообщение и кнопку «Повторить», если основной скрипт игры
 *    не удалось загрузить (например, пропал интернет).
 */
(function () {
  var theme = document.getElementById('ll-modern-ui');
  if (theme && document.head) {
    var keepThemeLast = function () {
      var node = theme.nextElementSibling;
      while (node) {
        var next = node.nextElementSibling;
        document.head.insertBefore(node, theme);
        node = next;
      }
    };
    try { new MutationObserver(keepThemeLast).observe(document.head, { childList: true }); } catch (e) {}
  }

  window.campBootFailed = function () {
    var card = document.querySelector('#boot .boot-card');
    if (!card || card.querySelector('[data-retry]')) return;
    var ru = /^(ru|uk|be|kk)/i.test(navigator.language || 'ru');
    var status = document.getElementById('boot-sub');
    if (status) status.textContent = ru ? 'Не удалось открыть игру. Попробуйте ещё раз.' : 'The game could not start. Please try again.';
    var button = document.createElement('button');
    button.type = 'button';
    button.dataset.retry = '';
    button.textContent = ru ? 'Повторить' : 'Retry';
    button.onclick = function () { location.reload(); };
    card.appendChild(button);
  };
})();
