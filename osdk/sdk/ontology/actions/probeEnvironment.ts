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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    probeStatus: {
      displayName: 'ProbeStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    probeTimestamp: {
      displayName: 'ProbeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signalData: {
      displayName: 'SignalData';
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
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly locationId: ActionParam.PrimitiveType<'string'>;

    readonly probeStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly probeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly signalData: ActionParam.PrimitiveType<'string'>;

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
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} locationId
 * @param {ActionParam.PrimitiveType<"string">} [probeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} probeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} signalData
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
