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
    signalPayload: {
      displayName: 'SignalPayload';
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
    transferredAt: {
      displayName: 'TransferredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Record a horizontal signal transfer between two active colonies.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly signalPayload?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceColonyId: ActionParam.PrimitiveType<'string'>;

    readonly targetColonyId: ActionParam.PrimitiveType<'string'>;

    readonly transferredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a horizontal signal transfer between two active colonies.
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
 * Record a horizontal signal transfer between two active colonies.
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
 * @param {ActionParam.PrimitiveType<"string">} [signalPayload]
 * @param {ActionParam.PrimitiveType<"string">} sourceColonyId
 * @param {ActionParam.PrimitiveType<"string">} targetColonyId
 * @param {ActionParam.PrimitiveType<"timestamp">} transferredAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transferSignal extends ActionDefinition<transferSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transferSignal';
    description: 'Record a horizontal signal transfer between two active colonies.';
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
