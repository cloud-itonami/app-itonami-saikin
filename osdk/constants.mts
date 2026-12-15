export const REPO_FULL_NAME = "cloud-itonami/app-itonami-saikin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-saikin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.saikincolonyontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSaikin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Saikin Colony Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Saikin horizontal signal-transfer domain where bacterial colonies probe environments, form, transfer signals, and lyse." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/saikin-colony-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProbeRecord": "entityId",
  "ColonyRecord": "entityId",
  "TransferRecord": "entityId",
  "KiHandoffRecord": "entityId",
  "LocationRecord": "entityId",
  "LyseRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "probe-environment": {
    "objectType": "ProbeRecord",
    "primaryKey": "entityId"
  },
  "form-colony": {
    "objectType": "ColonyRecord",
    "primaryKey": "entityId"
  },
  "transfer-signal": {
    "objectType": "TransferRecord",
    "primaryKey": "entityId"
  },
  "handoff-to-ki": {
    "objectType": "KiHandoffRecord",
    "primaryKey": "entityId"
  },
  "lyse-colony": {
    "objectType": "LyseRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
