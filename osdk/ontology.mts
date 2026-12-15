import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-saikin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProbeRecord = defineObject({
  apiName: "ProbeRecord",
  displayName: "Probe Record",
  pluralDisplayName: "Probe Records",
  description: "A record of an environment probe conducted at a specific location, capturing signal data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    locationId: str(),
    signalData: str(),
    probeTimestamp: ts(),
    probeStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColonyRecord = defineObject({
  apiName: "ColonyRecord",
  displayName: "Colony Record",
  pluralDisplayName: "Colony Records",
  description: "A bacterial colony formed at a probed location, carrying initial signal data from the probe.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originProbeId: str(),
    colonyStatus: str(),
    signalCount: int(),
    formedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransferRecord = defineObject({
  apiName: "TransferRecord",
  displayName: "Transfer Record",
  pluralDisplayName: "Transfer Records",
  description: "A record of horizontal signal transfer between two colonies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceColonyId: str(),
    targetColonyId: str(),
    transferredAt: ts(),
    signalPayload: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKiHandoffRecord = defineObject({
  apiName: "KiHandoffRecord",
  displayName: "Ki Handoff Record",
  pluralDisplayName: "Ki Handoff Records",
  description: "A record representing the formatted output prepared for Ki absorb input, not actually sent anywhere.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceColonyId: str(),
    formattedPayload: str(),
    handoffTimestamp: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocationRecord = defineObject({
  apiName: "LocationRecord",
  displayName: "Location Record",
  pluralDisplayName: "Location Records",
  description: "A geographic or logical location where probes are conducted and colonies form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    locationName: str(),
    probeCount: int(),
    lastProbedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLyseRecord = defineObject({
  apiName: "LyseRecord",
  displayName: "Lyse Record",
  pluralDisplayName: "Lyse Records",
  description: "A record of a colony being lysed, releasing its signals and ceasing activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    colonyId: str(),
    releasedSignalCount: int(),
    lysedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProbeAtLocation = defineLink({
  apiName: "probeAtLocation",
  one: {
    object: objProbeRecord,
    metadata: {
      apiName: "probes",
      displayName: "probes",
      pluralDisplayName: "probes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocationRecord,
    metadata: {
      apiName: "location",
      displayName: "location",
      pluralDisplayName: "location",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkColonyOriginatesFromProbe = defineLink({
  apiName: "colonyOriginatesFromProbe",
  one: {
    object: objColonyRecord,
    metadata: {
      apiName: "colonies",
      displayName: "colonies",
      pluralDisplayName: "colonies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeRecord,
    metadata: {
      apiName: "originProbe",
      displayName: "originProbe",
      pluralDisplayName: "originProbe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransferConnectsColonies = defineLink({
  apiName: "transferConnectsColonies",
  one: {
    object: objTransferRecord,
    metadata: {
      apiName: "transfers",
      displayName: "transfers",
      pluralDisplayName: "transfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyRecord,
    metadata: {
      apiName: "colony",
      displayName: "colony",
      pluralDisplayName: "colony",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandoffFromColony = defineLink({
  apiName: "handoffFromColony",
  one: {
    object: objKiHandoffRecord,
    metadata: {
      apiName: "handoffs",
      displayName: "handoffs",
      pluralDisplayName: "handoffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyRecord,
    metadata: {
      apiName: "sourceColony",
      displayName: "sourceColony",
      pluralDisplayName: "sourceColony",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLyseTargetsColony = defineLink({
  apiName: "lyseTargetsColony",
  one: {
    object: objLyseRecord,
    metadata: {
      apiName: "lyseRecords",
      displayName: "lyseRecords",
      pluralDisplayName: "lyseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyRecord,
    metadata: {
      apiName: "lysedColony",
      displayName: "lysedColony",
      pluralDisplayName: "lysedColony",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProbeEnvironment = defineCreateObjectAction({
  objectType: objProbeRecord,
  apiName: "probe-environment",
  displayName: "Probe Environment",
  description: "Create a new probe record at a specified location, capturing signal data separated by newlines or commas.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    locationId: reqStr(),
    signalData: reqStr(),
    probeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFormColony = defineCreateObjectAction({
  objectType: objColonyRecord,
  apiName: "form-colony",
  displayName: "Form Colony",
  description: "Form a new colony at a location using signal data from a prior probe. Requires an existing probe record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originProbeId: reqStr(),
    colonyStatus: reqStr(),
    signalCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransferSignal = defineCreateObjectAction({
  objectType: objTransferRecord,
  apiName: "transfer-signal",
  displayName: "Transfer Signal",
  description: "Record a horizontal signal transfer between two active colonies.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceColonyId: reqStr(),
    targetColonyId: reqStr(),
    transferredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHandoffToKi = defineCreateObjectAction({
  objectType: objKiHandoffRecord,
  apiName: "handoff-to-ki",
  displayName: "Handoff to Ki",
  description: "Format colony signals into the Ki absorb input structure for display only. No external transmission occurs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceColonyId: reqStr(),
    formattedPayload: reqStr(),
    handoffTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLyseColony = defineCreateObjectAction({
  objectType: objLyseRecord,
  apiName: "lyse-colony",
  displayName: "Lyse Colony",
  description: "Lysis an active colony, releasing its signals and marking it as inactive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    colonyId: reqStr(),
    releasedSignalCount: reqInt(),
    lysedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
