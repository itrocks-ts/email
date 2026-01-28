[![npm version](https://img.shields.io/npm/v/@itrocks/email?logo=npm)](https://www.npmjs.org/package/@itrocks/email)
[![npm downloads](https://img.shields.io/npm/dm/@itrocks/email)](https://www.npmjs.org/package/@itrocks/email)
[![GitHub](https://img.shields.io/github/last-commit/itrocks-ts/email?color=2dba4e&label=commit&logo=github)](https://github.com/itrocks-ts/email)
[![issues](https://img.shields.io/github/issues/itrocks-ts/email)](https://github.com/itrocks-ts/email/issues)
[![discord](https://img.shields.io/discord/1314141024020467782?color=7289da&label=discord&logo=discord&logoColor=white)](https://25.re/ditr)

# email

Unified email domain model for sent and received messages, independent of transport protocols.

It defines a consistent `Email` object with addresses, content, attachments, headers, threading metadata, and state,
designed to be shared across SMTP, IMAP, storage, indexing, and UI layers.

This package does not handle transport itself and is intended to be used with adapters such as SMTP clients,
IMAP clients, or persistence layers.

## Installation

```bash
npm i @itrocks/email
```
