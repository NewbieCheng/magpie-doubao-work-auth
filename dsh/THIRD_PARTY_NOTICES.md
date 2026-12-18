# Third-party notices

This plugin vendors the protocol implementation from
[`miaocell/magpie-doubao-work-auth`](https://github.com/miaocell/magpie-doubao-work-auth)
(main 0.5.7 plus the `next` branch / 0.6.0-rc.1 ACP transport, commit
`cd7c334`, MIT License), with adaptations for DSH-hosted storage, browser
sign-in waiting, DSH request attribution, live-only model catalogs, and
per-model length overrides. The original license and notice are preserved
under `src/magpie/LICENSE` and `src/magpie/NOTICE.md`.

`tests/fixtures/fake-acp-agent.mjs` is adapted from the upstream `next` branch
test fixture under the same MIT License. The Doubao CLI itself
(`@bytedance/doubao-cli`) is an official ByteDance package installed globally
on the user's machine; it is not bundled into this plugin's tarball.

The original project's NOTICE and license terms apply to the vendored files.
