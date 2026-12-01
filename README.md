# REDX RICH

**REDX RICH** is an interactive HTML message toolkit for Baileys-compatible WhatsApp bots.

**Powered by Team Red X**  
**Owner:** Abdul Rehman Rajpoot

## Compatibility

- Node.js 18+
- CommonJS
- Baileys-compatible socket with `relayMessage()`
- Designed to reuse the host bot's existing socket and Baileys alias. It does not create a WhatsApp connection or session.

## Install

```bash
npm install github:AbdulRehman19721986/-REDX-RICH
```

Or install from npm after publishing:

```bash
npm install @redxmini/rich
```

## Quick start

```js
const { AIRich, Button, Carousel, richSupported } = require('@redxmini/rich');

// Use the same socket created by your bot's Baileys alias.
await AIRich(sock, chatId, {
  title: 'REDX RICH',
  html: '<div style="padding:20px">Hello from REDX RICH</div>'
});

await Button(sock, chatId, {
  title: 'REDX RICH',
  text: 'Interactive card',
  buttons: [{ id: 'open', text: 'Open' }]
});

await Carousel(sock, chatId, {
  title: 'REDX COLLECTION',
  cards: [{ title: 'Card 1', body: 'First card' }, { title: 'Card 2', body: 'Second card' }]
});

console.log(richSupported(sock));
```

## API

- `AIRich(sock, chatId, { title, html })`: sends an HTML rich-response view.
- `Button(sock, chatId, options)`: sends a rich card with button-like HTML actions. WhatsApp HTML views do not deliver arbitrary DOM click events back to the bot; use normal WhatsApp reply commands for server-side actions.
- `ButtonV2`: alias of `Button`.
- `Carousel(sock, chatId, { title, cards })`: sends a horizontally scrollable card collection.
- `Toolkit`: helper methods for escaping HTML, building cards and sending HTML.
- `richSupported(sock)`: checks whether the socket exposes `relayMessage()`.

## Games

`require('@redxmini/rich/games')` exports a small REDX game-view builder. The game HTML runs client-side inside the supported WhatsApp rich view; local browser storage availability depends on the WhatsApp client.

## Notes

This package uses the host bot's socket. It does not import, replace, patch, or start another Baileys client. Rich HTML rendering is WhatsApp-client dependent and may not be available on every client/version.

## Branding

REDX RICH · Powered by Team Red X  
© 2026 Abdul Rehman Rajpoot
