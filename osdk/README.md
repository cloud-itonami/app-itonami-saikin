<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-saikin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-saikin-v1`
- **Display Name**: Saikin Colony Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `saikinBacterialColonyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `saikinBacterialColonyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProbeRecord` (PK: `probeId`) — An environment probe at a specific location, capturing signal data before colony formation.
- `ColonyRecord` (PK: `colonyId`) — A bacterial colony formed at a probed location, carrying initial signal data.
- `TransferRecord` (PK: `transferId`) — A horizontal gene transfer event between two colonies.
- `LyseRecord` (PK: `lyseId`) — A lysis event that terminates a colony and releases its signal.
- `KiHandoffRecord` (PK: `handoffId`) — A formatted record prepared for Ki absorb input, displayed locally but not transmitted externally.
- `LocationRecord` (PK: `locationId`) — A geographic or logical location where probes and colonies can exist.
