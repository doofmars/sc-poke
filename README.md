# Sharkord Poke Plugin

Poke users to get their attention.

This plugin adds notify user button to the user action popover row.
By clicking the button the other user is notified via a popup message.

The plugin exposes a `poke` permission, a typed `poke` server action, and
targeted notifications. The user popover shows a Poke button for other users.

> **Alpha.** The plugin SDK and its tooling are early and APIs change between
> SDK versions. They are not on npm yet, `bun run setup` installs them from git.

## Roadmap

- [ ] Settings
  - Enable/Disable Sound
  - Upload sound file 
  - Set rate limit
  - Eternal notifications 
- [ ] Sound on poke
- [ ] Rate limit for poke
- [ ] Eternal notification
- [ ] Block poke for offline users

## Quick start

```bash
bun run setup   # clones and links the SDK and builder, run again to update them
bun dev         # rebuilds on every save and installs into your server
```

Set `SHARKORD_PLUGINS_PATH` in `.env` first (see `.env.example`). When it is
ready, `bun run build` makes the release build and `bun run publish` releases
it on GitHub and opens a PR on the plugin registry.

## Docs

- [Create a plugin](https://sharkord.com/docs/plugins/create-plugin): layout, manifest, the dev loop and the pitfalls
- [Contract](https://sharkord.com/docs/plugins/contract): how the server and client halves share types
- [Permissions](https://sharkord.com/docs/plugins/permissions): who can use what the plugin does
- [Marketplace](https://sharkord.com/docs/plugins/marketplace): publishing
- [API reference](https://sharkord.com/docs/plugins/api-reference): everything the SDK can do
