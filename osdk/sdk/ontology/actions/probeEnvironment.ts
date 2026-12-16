import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace probeEnvironment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    colonyId: {
      displayName: 'ColonyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    locationId: {
      displayName: 'LocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    probedAt: {
      displayName: 'ProbedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    probeId: {
      displayName: 'ProbeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probeValid: {
      displayName: 'ProbeValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalPayload: {
      displayName: 'SignalPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new probe record at a specified location, capturing signal data separated by newlines or commas.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly colonyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly locationId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly probedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly probeId: ActionParam.PrimitiveType<'string'>;

    readonly probeValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalPayload: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new probe record at a specified location, capturing signal data separated by newlines or commas.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: probeEnvironment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<probeEnvironment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new probe record at a specified location, capturing signal data separated by newlines or commas.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [colonyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} locationId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} probedAt
 * @param {ActionParam.PrimitiveType<"string">} probeId
 * @param {ActionParam.PrimitiveType<"boolean">} [probeValid]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} signalPayload
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface probeEnvironment extends ActionDefinition<probeEnvironment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'probeEnvironment';
    description: 'Create a new probe record at a specified location, capturing signal data separated by newlines or commas.';
    displayName: 'Probe Environment';
    modifiedEntities: {
      ProbeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: probeEnvironment.ParamsDefinition;
    rid: 'ri.action.probe-environment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'probe-environment';

    signatures: probeEnvironment.Signatures;
  };
  apiName: 'probeEnvironment';
  type: 'action';
  unsanitizedApiName: 'probe-environment';
  osdkMetadata: typeof $osdkMetadata;
}

export const probeEnvironment: probeEnvironment = {
  apiName: 'probeEnvironment',
  type: 'action',
  unsanitizedApiName: 'probe-environment',
  osdkMetadata: $osdkMetadata,
};
