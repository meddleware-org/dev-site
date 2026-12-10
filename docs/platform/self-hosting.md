---
title: Self-hosting
description: What you would run to host Meddleware's tools yourself, in what order, what each part needs, and where each part's own instructions are.
---

# Self-hosting

Everything Meddleware runs is open source (0BSD) and is an ordinary container configured with environment variables, so you can run your own copy
anywhere containers run. This page is the map: what you would run, in what order, and what each part needs. It does not repeat the instructions;
each part's own repository (or its page on this site) has them, and each link below goes there.

## The order

1. **A server.** Any Linux host that runs containers. Meddleware's own runs on a Kubernetes cluster, built from an unattended
   install by [`node-provisioning`](https://github.com/meddleware-org/node-provisioning) (a signed tool that builds the install image and the node setup);
   that is optional, and nothing below needs Kubernetes.
2. **The static apps and sites.** Every tool's interface is a set of static files. [`static-server`](https://github.com/meddleware-org/static-server) is the small
   server (a container image) every one of ours is built on top of; its README covers configuration and the security headers it sets.
3. **The services a tool needs.** Pick the tool you want to offer and run only what its row says it needs.
4. **Sign-in, only for the parts that have an operator console.** [`accounts`](https://github.com/meddleware-org/accounts) is the Keycloak image with our
   login theme and the realm as code, and [`wallet-oidc`](https://github.com/meddleware-org/wallet-oidc) adds sign-in with a wallet. The contract between
   them and the services is in [`identity-contract`](https://github.com/meddleware-org/identity-contract); any provider that passes its test suite can replace Keycloak.

## What each part needs

| Part | What it does | It needs | Start here |
| --- | --- | --- | --- |
| Walrus upload relay behind an access gate | lets holders of an access pass upload to Walrus | Mysten's `walrus-upload-relay`, a Sui full node, the gateway below | [Self-host a relay](/sui/walrus-storage/relay-self-host) |
| `access-gate-gateway` | checks an access pass before a request reaches a service (a Cloudflare Worker or a Rust container) | a Sui full node (gRPC); on Workers, a Cloudflare account | the repository's Quickstart sections |
| `sui-indexer` | a read index of the chain events the tools show | PostgreSQL, a Sui full node (gRPC) | the repository's Configuration section |
| `content-hub-service` and `content-hub-ui` | the publishing console and the public roadmap | PostgreSQL; sign-in and OpenFGA for the console | the repository's Configuration and Database roles sections |
| `link-in-bio-service` and `link-in-bio-ui` | the Link in Bio pages and the hosted app | PostgreSQL; a payment provider only if you charge | the repository's Quick start |
| `chain-payments-service` | crypto payments with quoted exact amounts | PostgreSQL, a Sui full node, signing keys | the repository's Running section |
| `registry-token-service` and `registry-auth-proxy` | a container registry with sign-in and per-organisation permissions | a registry (`distribution`), sign-in and OpenFGA | each repository's Quick start |
| `status-ui` and `platform-probe` | the status page and the checks behind it | nothing but the services they probe | each repository's Environment or Configuration section |

The on-chain contracts the tools use ([`access-gate-sui`](https://github.com/meddleware-org/access-gate-sui), `sealed-storage-sui`, `token-issuance-template-sui`,
`chain-payments-sui`) are published to a Sui network once; you either use the published packages or publish your own and point the clients at them.

## Where the detail lives

- How a tool is built from layers, and what each layer is: [How it fits together](/platform/).
- Which standards each part speaks, so you can swap a part: [Standards we use](/platform/standards).
- Leaving, with your data: each tool's export is described on its own page, and the right to leave is one of the platform's commitments.
