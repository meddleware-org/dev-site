---
title: APIs and their descriptions
description: The HTTP APIs Meddleware's services offer, where each one's machine-readable description lives, and what its errors look like.
---

# APIs and their descriptions

Every public HTTP API of the platform is listed here with its base address, the document that describes it for a machine (an
[OpenAPI](https://spec.openapis.org/oas/latest.html) description, where one exists) and the shape of its errors. Use the description to
generate a client or to check what the service promises; the page for each tool says what the tool does.

**Errors.** The platform's own APIs answer a failure as a [problem document](https://www.rfc-editor.org/rfc/rfc9457) (RFC 9457, media type
`application/problem+json`): `type`, `title`, `status` and `detail`. Each API also keeps the members it sent before the change, so existing
clients keep working. A few answers keep another shape on purpose, because a standard or a protocol fixes it; the table says which.

| API | Base address | Description document | Errors |
| --- | --- | --- | --- |
| Status | `https://status.meddleware.co.uk/api/` | [`/api/openapi.json`](https://status.meddleware.co.uk/api/openapi.json) (served by the service itself) | not applicable: it answers `200` with a snapshot |
| Content hub, public routes | `https://feeds.meddleware.dev/public/v1/` | [`/public/v1/openapi.json`](https://feeds.meddleware.dev/public/v1/openapi.json) | problem document, with `error` and `message` kept |
| Link in Bio | `https://app.meddleware.link/api/v1/` | committed in the [service's repository](https://github.com/meddleware-org/link-in-bio-service/tree/main/openapi) (`app.json`) | problem document, with `error`, `code`, `issues` and `retryAfter` kept |
| Sui index | `https://sui-indexer.meddleware.dev/v1/` | none yet: the routes are listed in the [service's README](https://github.com/meddleware-org/sui-indexer#readme) | problem document, with `error` kept |
| Chain Payments | `https://chain-payments.meddleware.dev/v1/` | none yet | problem document, with `error` kept |
| Walrus upload relay (behind the access gate) | `https://sui-walrus-storage-relay-testnet.meddleware.dev/v1/` | the gate's protocol is described in the [gateway's README](https://github.com/meddleware-org/access-gate-gateway#readme) | `{error, code}` inside the versioned access-proof protocol; send `Accept: application/problem+json` to get an RFC 9457 problem document with the same `error` and `code` |
| Container registry | `https://registry.meddleware.co.uk/v2/` | the [OCI Distribution specification](https://github.com/opencontainers/distribution-spec) | the OCI error body, which docker and podman read |
| Sign-in (OpenID Connect) | `https://accounts.meddleware.co.uk/realms/meddleware/` | [`.well-known/openid-configuration`](https://accounts.meddleware.co.uk/realms/meddleware/.well-known/openid-configuration) | the OAuth 2.0 error body ([RFC 6749](https://www.rfc-editor.org/rfc/rfc6749)) |

Descriptions marked "none yet" are on the list of things we have not written; the tool's README is accurate in the meantime.
