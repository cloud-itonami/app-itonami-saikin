export const REPO_FULL_NAME = "cloud-itonami/app-itonami-saikin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-saikin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.saikinbacterialcolony" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSaikin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Saikin Colony Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for on-device bacterial colony simulation: probing environments, forming colonies, transferring horizontal signals, lysing, and preparing Ki handoff records." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "saikinBacterialColonyToRepositoryAnchor",
    "fromObject": "ProbeRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "saikinBacterialColonyToCanonicalParent",
    "fromObject": "ProbeRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/saikin-bacterial-colony-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProbeRecord": "probeId",
  "ColonyRecord": "colonyId",
  "TransferRecord": "transferId",
  "LyseRecord": "lyseId",
  "KiHandoffRecord": "handoffId",
  "LocationRecord": "locationId"
} as const;
export const ACTION_BINDINGS = {
  "probe-environment": {
    "objectType": "ProbeRecord",
    "primaryKey": "probeId"
  },
  "form-colony": {
    "objectType": "ColonyRecord",
    "primaryKey": "colonyId"
  },
  "transfer-signal": {
    "objectType": "TransferRecord",
    "primaryKey": "transferId"
  },
  "lyse-colony": {
    "objectType": "LyseRecord",
    "primaryKey": "lyseId"
  },
  "handoff-to-ki": {
    "objectType": "KiHandoffRecord",
    "primaryKey": "handoffId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
