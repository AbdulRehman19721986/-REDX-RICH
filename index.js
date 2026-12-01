'use strict';

const crypto = require('crypto');

function richSupported(sock) {
  return !!sock && typeof sock.relayMessage === 'function';
}
function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[ch]);
}
function wrapCard(title, body) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
  *{box-sizing:border-box}body{margin:0;background:transparent;color:#eaf5ff;font-family:system-ui,Arial,sans-serif}
  .card{max-width:460px;margin:auto;padding:18px;border-radius:20px;background:linear-gradient(145deg,#111b35,#07101f);border:1px solid #2d557b}
  h2{margin:0 0 12px;color:#8eeaff;font-size:20px}.body{line-height:1.5;font-size:14px}
  .brand{margin-top:18px;font-size:10px;letter-spacing:2px;color:#70b6c9;text-align:center}
  </style></head><body><section class="card"><h2>${escapeHtml(title || 'REDX RICH')}</h2><div class="body">${body || ''}</div><div class="brand">POWERED BY TEAM RED X</div></section></body></html>`;
}
async function AIRich(sock, chatId, options = {}) {
  if (!richSupported(sock)) throw new Error('REDX RICH requires a Baileys-compatible socket with relayMessage().');
  const title = options.title || 'REDX RICH';
  const html = String(options.html || wrapCard(title, escapeHtml(options.text || 'Interactive message')));
  const responseId = crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex');
  const responseData = {
    response_id: responseId,
    sections: [{ view_model: {
      primitive: { __typename: 'GenAIaeacdsnwHtmlPrimitive', payload: html, trusted_sources: [] },
      __typename: 'GenAISingleLayoutViewModel'
    }}]
  };
  const data = Buffer.from(JSON.stringify(responseData), 'utf8').toString('base64');
  return sock.relayMessage(chatId, {
    messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2,
      botMetadata: { messageDisclaimerText: '', botResponseId: responseId } },
    botForwardedMessage: { message: { richResponseMessage: {
      messageType: 1, submessages: [{ messageType: 2, messageText: String(title) }],
      unifiedResponse: { data },
      contextInfo: { forwardingScore: 1, isForwarded: true,
        forwardedAiBotMessageInfo: { botJid: '867051314767696@bot' }, forwardOrigin: 4 }
    }}}
  }, { messageId: responseId });
}
function Button(sock, chatId, options = {}) {
  const buttons = (options.buttons || []).map(b =>
    '<span style="display:inline-block;margin:5px;padding:10px 14px;border-radius:10px;background:#164d69;color:#fff;font-weight:700">' +
    escapeHtml(b.text || b.title || 'Open') + '</span>'
  ).join('');
  const body = '<p>' + escapeHtml(options.text || '') + '</p>' + buttons;
  return AIRich(sock, chatId, { title: options.title || 'REDX RICH', html: wrapCard(options.title || 'REDX RICH', body) });
}
function Carousel(sock, chatId, options = {}) {
  const cards = (options.cards || []).map(card =>
    '<article style="min-width:78%;padding:14px;border-radius:14px;background:#172b46;border:1px solid #355b7d">' +
    '<h3 style="margin:0 0 8px;color:#8eeaff">' + escapeHtml(card.title || 'REDX CARD') + '</h3>' +
    '<p style="margin:0">' + escapeHtml(card.body || card.text || '') + '</p></article>'
  ).join('');
  const body = '<div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">' + cards + '</div>';
  return AIRich(sock, chatId, { title: options.title || 'REDX COLLECTION', html: wrapCard(options.title || 'REDX COLLECTION', body) });
}
const Toolkit = {
  escapeHtml,
  wrapCard,
  send: AIRich,
  supported: richSupported
};
module.exports = { Button, ButtonV2: Button, Carousel, AIRich, Toolkit, richSupported };
