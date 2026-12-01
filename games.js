'use strict';

const { AIRich, Toolkit } = require('./index');

function gameView(sock, chatId, options = {}) {
  const title = options.title || 'REDX ARCADE';
  const game = options.game || 'Choose a game from your bot menu.';
  const html = Toolkit.wrapCard(title,
    '<div style="padding:18px;border-radius:14px;background:#142943;text-align:center">' +
    '<div style="font-size:42px">🎮</div><h3 style="color:#8eeaff">' + Toolkit.escapeHtml(game) +
    '</h3><p>Powered by Team Red X</p></div>');
  return AIRich(sock, chatId, { title, html });
}
module.exports = { gameView };
