'use strict';
const assert = require('assert');
const api = require('../index');
const games = require('../games');

assert.strictEqual(typeof api.AIRich, 'function');
assert.strictEqual(typeof api.Button, 'function');
assert.strictEqual(typeof api.ButtonV2, 'function');
assert.strictEqual(typeof api.Carousel, 'function');
assert.strictEqual(api.richSupported({ relayMessage() {} }), true);
assert.strictEqual(api.richSupported({ sendMessage() {} }), false);
assert.strictEqual(api.Toolkit.escapeHtml('<REDX & "RICH">'), '&lt;REDX &amp; &quot;RICH&quot;&gt;');
assert.strictEqual(typeof games.gameView, 'function');

(async () => {
  let relayed = false;
  const sock = { async relayMessage(jid, payload, options) {
    relayed = true;
    assert.strictEqual(jid, 'chat@s.whatsapp.net');
    assert.ok(payload.botForwardedMessage.message.richResponseMessage.unifiedResponse.data);
    assert.ok(options.messageId);
    return { key: { id: options.messageId } };
  }};
  await api.AIRich(sock, 'chat@s.whatsapp.net', { title: 'REDX TEST', html: '<p>ok</p>' });
  assert.strictEqual(relayed, true);
  console.log('REDX RICH smoke tests passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
