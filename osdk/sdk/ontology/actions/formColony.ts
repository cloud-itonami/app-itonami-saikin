import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace formColony {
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
      nullable: false;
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
    formedAt: {
      displayName: 'FormedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAlive: {
      displayName: 'IsAlive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    locationId: {
      displayName: 'LocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lyseId: {
      displayName: 'LyseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originProbeId: {
      displayName: 'OriginProbeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    transferId: {
      displayName: 'TransferId';
      multiplicity: false;
      nullable: true;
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
   * Create a new colony record seeded from a prior probe at the same location. Requires a valid probe to exist first.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly colonyId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAlive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly locationId: ActionParam.PrimitiveType<'string'>;

    readonly lyseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originProbeId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalPayload: ActionParam.PrimitiveType<'string'>;

    readonly transferId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new colony record seeded from a prior probe at the same location. Requires a valid probe to exist first.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: formColony.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<formColony.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new colony record seeded from a prior probe at the same location. Requires a valid probe to exist first.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} colonyId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [formedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAlive]
 * @param {ActionParam.PrimitiveType<"string">} locationId
 * @param {ActionParam.PrimitiveType<"string">} [lyseId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} originProbeId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} signalPayload
 * @param {ActionParam.PrimitiveType<"string">} [transferId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface formColony extends ActionDefinition<formColony.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'formColony';
    description: 'Create a new colony record seeded from a prior probe at the same location. Requires a valid probe to exist first.';
    displayName: 'Form Colony';
    modifiedEntities: {
      ColonyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: formColony.ParamsDefinition;
    rid: 'ri.action.form-colony';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'form-colony';

    signatures: formColony.Signatures;
  };
  apiName: 'formColony';
  type: 'action';
  unsanitizedApiName: 'form-colony';
  osdkMetadata: typeof $osdkMetadata;
}

export const formColony: formColony = {
  apiName: 'formColony',
  type: 'action',
  unsanitizedApiName: 'form-colony',
  osdkMetadata: $osdkMetadata,
};
