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
    colonyStatus: {
      displayName: 'ColonyStatus';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originProbeId: {
      displayName: 'OriginProbeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalCount: {
      displayName: 'SignalCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Form a new colony at a location using signal data from a prior probe. Requires an existing probe record.
   */
  export interface Params {
    readonly colonyStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originProbeId: ActionParam.PrimitiveType<'string'>;

    readonly signalCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Form a new colony at a location using signal data from a prior probe. Requires an existing probe record.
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
 * Form a new colony at a location using signal data from a prior probe. Requires an existing probe record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} colonyStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [formedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} originProbeId
 * @param {ActionParam.PrimitiveType<"integer">} signalCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface formColony extends ActionDefinition<formColony.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'formColony';
    description: 'Form a new colony at a location using signal data from a prior probe. Requires an existing probe record.';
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
