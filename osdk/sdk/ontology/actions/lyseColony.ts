import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lyseColony {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lysedAt: {
      displayName: 'LysedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releasedSignalCount: {
      displayName: 'ReleasedSignalCount';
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
   * Lysis an active colony, releasing its signals and marking it as inactive.
   */
  export interface Params {
    readonly colonyId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lysedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly releasedSignalCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Lysis an active colony, releasing its signals and marking it as inactive.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lyseColony.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lyseColony.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Lysis an active colony, releasing its signals and marking it as inactive.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} colonyId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lysedAt
 * @param {ActionParam.PrimitiveType<"integer">} releasedSignalCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface lyseColony extends ActionDefinition<lyseColony.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lyseColony';
    description: 'Lysis an active colony, releasing its signals and marking it as inactive.';
    displayName: 'Lyse Colony';
    modifiedEntities: {
      LyseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: lyseColony.ParamsDefinition;
    rid: 'ri.action.lyse-colony';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lyse-colony';

    signatures: lyseColony.Signatures;
  };
  apiName: 'lyseColony';
  type: 'action';
  unsanitizedApiName: 'lyse-colony';
  osdkMetadata: typeof $osdkMetadata;
}

export const lyseColony: lyseColony = {
  apiName: 'lyseColony',
  type: 'action',
  unsanitizedApiName: 'lyse-colony',
  osdkMetadata: $osdkMetadata,
};
