import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProbeRecord = defineObject({
  apiName: "ProbeRecord",
  displayName: "Probe Record",
  pluralDisplayName: "Probe Records",
  description: "An environment probe at a specific location, capturing signal data before colony formation.",
  primaryKeyPropertyApiName: "probeId",
  titlePropertyApiName: "probeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeId: str(),
    locationId: str(),
    signalPayload: str(),
    probedAt: ts(),
    probeValid: bool(),
    colonyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColonyRecord = defineObject({
  apiName: "ColonyRecord",
  displayName: "Colony Record",
  pluralDisplayName: "Colony Records",
  description: "A bacterial colony formed at a probed location, carrying initial signal data.",
  primaryKeyPropertyApiName: "colonyId",
  titlePropertyApiName: "colonyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    colonyId: str(),
    originProbeId: str(),
    locationId: str(),
    signalPayload: str(),
    formedAt: ts(),
    isAlive: bool(),
    transferId: str(),
    lyseId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransferRecord = defineObject({
  apiName: "TransferRecord",
  displayName: "Transfer Record",
  pluralDisplayName: "Transfer Records",
  description: "A horizontal gene transfer event between two colonies.",
  primaryKeyPropertyApiName: "transferId",
  titlePropertyApiName: "transferId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transferId: str(),
    sourceColonyId: str(),
    targetColonyId: str(),
    transferredPayload: str(),
    transferredAt: ts(),
    transferComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLyseRecord = defineObject({
  apiName: "LyseRecord",
  displayName: "Lyse Record",
  pluralDisplayName: "Lyse Records",
  description: "A lysis event that terminates a colony and releases its signal.",
  primaryKeyPropertyApiName: "lyseId",
  titlePropertyApiName: "lyseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lyseId: str(),
    colonyId: str(),
    releasedPayload: str(),
    lysedAt: ts(),
    signalReleased: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKiHandoffRecord = defineObject({
  apiName: "KiHandoffRecord",
  displayName: "Ki Handoff Record",
  pluralDisplayName: "Ki Handoff Records",
  description: "A formatted record prepared for Ki absorb input, displayed locally but not transmitted externally.",
  primaryKeyPropertyApiName: "handoffId",
  titlePropertyApiName: "handoffId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handoffId: str(),
    sourceColonyId: str(),
    formattedPayload: str(),
    preparedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocationRecord = defineObject({
  apiName: "LocationRecord",
  displayName: "Location Record",
  pluralDisplayName: "Location Records",
  description: "A geographic or logical location where probes and colonies can exist.",
  primaryKeyPropertyApiName: "locationId",
  titlePropertyApiName: "locationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    locationId: str(),
    locationName: str(),
    environmentType: str(),
    registeredAt: ts(),
    isActive: bool(),
    probeId: str(),
    colonyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "probeId",
});

export const linkColonyAtLocation = defineLink({
  apiName: "colonyAtLocation",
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
    object: objLocationRecord,
    metadata: {
      apiName: "locationRef2",
      displayName: "locationRef2",
      pluralDisplayName: "locationRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "colonyId",
});

export const linkColonyOriginProbe = defineLink({
  apiName: "colonyOriginProbe",
  one: {
    object: objColonyRecord,
    metadata: {
      apiName: "derivedProbes",
      displayName: "derivedProbes",
      pluralDisplayName: "derivedProbes",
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
  manyForeignKeyProperty: "colonyId",
});

export const linkTransferSourceColony = defineLink({
  apiName: "transferSourceColony",
  one: {
    object: objTransferRecord,
    metadata: {
      apiName: "outgoingTransfers",
      displayName: "outgoingTransfers",
      pluralDisplayName: "outgoingTransfers",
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
  manyForeignKeyProperty: "transferId",
});

export const linkLyseTargetColony = defineLink({
  apiName: "lyseTargetColony",
  one: {
    object: objLyseRecord,
    metadata: {
      apiName: "lysisEvents",
      displayName: "lysisEvents",
      pluralDisplayName: "lysisEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyRecord,
    metadata: {
      apiName: "targetColony",
      displayName: "targetColony",
      pluralDisplayName: "targetColony",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lyseId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "saikinBacterialColonyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "saikinBacterialColonyGovernedRecords",
      displayName: "saikinBacterialColonyGovernedRecords",
      pluralDisplayName: "saikinBacterialColonyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "saikinBacterialColonyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "saikinBacterialColonyDomainItems",
      displayName: "saikinBacterialColonyDomainItems",
      pluralDisplayName: "saikinBacterialColonyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProbeEnvironment = defineCreateObjectAction({
  objectType: objProbeRecord,
  apiName: "probe-environment",
  displayName: "Probe Environment",
  description: "Create a new probe record at a specified location, capturing signal data separated by newlines or commas.",
  status: "active",
  parameterConfiguration: {
    probeId: reqStr(),
    locationId: reqStr(),
    signalPayload: reqStr(),
    probedAt: reqTs(),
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
  description: "Create a new colony record seeded from a prior probe at the same location. Requires a valid probe to exist first.",
  status: "active",
  parameterConfiguration: {
    colonyId: reqStr(),
    originProbeId: reqStr(),
    locationId: reqStr(),
    signalPayload: reqStr(),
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
  description: "Record a horizontal gene transfer event between two living colonies, moving signal payload from source to target.",
  status: "active",
  parameterConfiguration: {
    transferId: reqStr(),
    sourceColonyId: reqStr(),
    targetColonyId: reqStr(),
    transferredPayload: reqStr(),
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
  description: "Trigger lysis of a colony, releasing its signal and marking the colony as no longer alive.",
  status: "active",
  parameterConfiguration: {
    lyseId: reqStr(),
    colonyId: reqStr(),
    releasedPayload: reqStr(),
    lysedAt: reqTs(),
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
  description: "Format colony data into Ki absorb input structure for local display only. No external transmission occurs.",
  status: "active",
  parameterConfiguration: {
    handoffId: reqStr(),
    sourceColonyId: reqStr(),
    formattedPayload: reqStr(),
    preparedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
