import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace handoffToKi {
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
    formattedPayload: {
      displayName: 'FormattedPayload';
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
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceColonyId: {
      displayName: 'SourceColonyId';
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
   * Format colony signals into the Ki absorb input structure for display only. No external transmission occurs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formattedPayload: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceColonyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Format colony signals into the Ki absorb input structure for display only. No external transmission occurs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: handoffToKi.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<handoffToKi.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Format colony signals into the Ki absorb input structure for display only. No external transmission occurs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formattedPayload
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} handoffTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"string">} sourceColonyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface handoffToKi extends ActionDefinition<handoffToKi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'handoffToKi';
    description: 'Format colony signals into the Ki absorb input structure for display only. No external transmission occurs.';
    displayName: 'Handoff to Ki';
    modifiedEntities: {
      KiHandoffRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: handoffToKi.ParamsDefinition;
    rid: 'ri.action.handoff-to-ki';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'handoff-to-ki';

    signatures: handoffToKi.Signatures;
  };
  apiName: 'handoffToKi';
  type: 'action';
  unsanitizedApiName: 'handoff-to-ki';
  osdkMetadata: typeof $osdkMetadata;
}

export const handoffToKi: handoffToKi = {
  apiName: 'handoffToKi',
  type: 'action',
  unsanitizedApiName: 'handoff-to-ki',
  osdkMetadata: $osdkMetadata,
};
