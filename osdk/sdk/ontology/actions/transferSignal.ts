import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transferSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceColonyId: {
      displayName: 'SourceColonyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetColonyId: {
      displayName: 'TargetColonyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferComplete: {
      displayName: 'TransferComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    transferId: {
      displayName: 'TransferId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferredAt: {
      displayName: 'TransferredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transferredPayload: {
      displayName: 'TransferredPayload';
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
   * Record a horizontal gene transfer event between two living colonies, moving signal payload from source to target.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceColonyId: ActionParam.PrimitiveType<'string'>;

    readonly targetColonyId: ActionParam.PrimitiveType<'string'>;

    readonly transferComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly transferId: ActionParam.PrimitiveType<'string'>;

    readonly transferredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transferredPayload: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a horizontal gene transfer event between two living colonies, moving signal payload from source to target.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transferSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transferSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a horizontal gene transfer event between two living colonies, moving signal payload from source to target.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceColonyId
 * @param {ActionParam.PrimitiveType<"string">} targetColonyId
 * @param {ActionParam.PrimitiveType<"boolean">} [transferComplete]
 * @param {ActionParam.PrimitiveType<"string">} transferId
 * @param {ActionParam.PrimitiveType<"timestamp">} [transferredAt]
 * @param {ActionParam.PrimitiveType<"string">} transferredPayload
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transferSignal extends ActionDefinition<transferSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transferSignal';
    description: 'Record a horizontal gene transfer event between two living colonies, moving signal payload from source to target.';
    displayName: 'Transfer Signal';
    modifiedEntities: {
      TransferRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: transferSignal.ParamsDefinition;
    rid: 'ri.action.transfer-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transfer-signal';

    signatures: transferSignal.Signatures;
  };
  apiName: 'transferSignal';
  type: 'action';
  unsanitizedApiName: 'transfer-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const transferSignal: transferSignal = {
  apiName: 'transferSignal',
  type: 'action',
  unsanitizedApiName: 'transfer-signal',
  osdkMetadata: $osdkMetadata,
};
