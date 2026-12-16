<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-funamori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-funamori-v1`
- **Display Name**: Funamori Salinity-Gradient Power Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `funamoriSalinityGradientToRepositoryAnchor` -> `gov.RepositoryAnchor`, `funamoriSalinityGradientToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SiteQualification` (PK: `entityId`) — Qualified river-sea source pair for salinity-gradient power generation, bound to ADR-2605265600 constitutional gates.
- `MembraneAttestation` (PK: `entityId`) — Attestation record for a forward-osmosis or reverse-electrodialysis membrane, validating material and performance against ADR specifications.
- `StackAssembly` (PK: `entityId`) — Physical stack assembly of membranes and spacers for a salinity-gradient power cell, tracking commissioning state.
- `PlantFacility` (PK: `entityId`) — Physical plant facility housing stack assemblies and grid interconnection, representing the operational power-generation site.
- `DesignMarginRecord` (PK: `entityId`) — Evaluated design margin for a salinity-gradient system, comparing theoretical and achieved performance against ADR constraints.
- `SalinityGradientReview` (PK: `entityId`) — Governed review record for a salinity-gradient power project, aggregating site, membrane, and stack evaluations.
