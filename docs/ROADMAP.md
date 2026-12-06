# Roadmap

This roadmap records planned publisher work that has concrete repository evidence but remains
unstarted or unsettled. It does not alter the producer-owned bundle contract.

## Priority 1: Consolidate strict-build execution

Presentation publication now has one Python 3.13 contract with an optional virtual environment, but
the importer and presentation publisher still launch strict MkDocs builds through separate helpers.

- Extract one typed strict-build runner shared by
  [scripts/site_deployment.py](../scripts/site_deployment.py) and
  [scripts/import_publication_bundle.py](../scripts/import_publication_bundle.py).
- Make bundle import and presentation publication use the same interpreter and dependency checks.
- Replace the untyped build callback contracts with one explicit callable protocol or alias.
- Verify both publication routes preserve the same build failure and last-good-release semantics.

**Owner.** Publisher runtime and documentation maintainers.

## Resolved: Separate publication-admission policy from presentation work

Publication admission now belongs to `vosslab-podcast`; the publisher-local post validator was
removed. [scripts/import_publication_bundle.py](../scripts/import_publication_bundle.py) receives
producer-owned bytes, checks placement mechanics, and delegates rendering to a strict MkDocs build.
Citation-policy decisions remain producer-owned, not pending publisher presentation work.

## Priority 3: Remove the deployment/recovery import cycle

[scripts/site_deployment.py](../scripts/site_deployment.py) imports
[scripts/publication_transaction.py](../scripts/publication_transaction.py) inside `publish_site`,
while the transaction module imports the deployment module to decide whether a derived release serves
a bundle. The deferred import avoids an initialization failure but leaves transaction ownership split.

- Extract the shared lock and served-release receipt predicates into a neutral publisher-runtime
  module with one-directional imports.
- Keep bundle staging and commit recovery in the transaction module; keep presentation source
  validation, identity, and promotion in the deployment module.
- Give build callbacks an explicit callable type while consolidating the shared build mechanism.
- Verify importer idempotency, interrupted-transaction recovery, presentation idempotency, and
  failed-build preservation after the dependency boundary changes.

**Owner.** Publisher runtime architecture.

## Intentionally not started

- New bundle schemas, evidence formats, generation behavior, Git evidence collection, model
  execution, and scheduling remain owned by `vosslab-podcast`.
- Replacing the LAN static server or exposing the site to the public internet is outside the current
  private-network deployment scope.
