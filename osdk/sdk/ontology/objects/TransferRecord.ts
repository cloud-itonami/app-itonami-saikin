import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ColonyRecord } from './ColonyRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TransferRecord {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceColonyId'
    | 'targetColonyId'
    | 'transferComplete'
    | 'transferId'
    | 'transferredAt'
    | 'transferredPayload'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly outgoingTransfers: ColonyRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceColonyId'
     */
    readonly sourceColonyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetColonyId'
     */
    readonly targetColonyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferComplete'
     */
    readonly transferComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferId'
     */
    readonly transferId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TransferredAt'
     */
    readonly transferredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferredPayload'
     */
    readonly transferredPayload: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TransferRecord, TransferRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransferRecord.Props = keyof TransferRecord.Props,
  > = $Osdk.Instance<TransferRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransferRecord.Props = keyof TransferRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TransferRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TransferRecord';
  primaryKeyApiName: 'transferId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TransferRecord.ObjectSet;
    props: TransferRecord.Props;
    linksType: TransferRecord.Links;
    strictProps: TransferRecord.StrictProps;
    requiredProps: 'transferId';
    apiName: 'TransferRecord';
    description: 'A horizontal gene transfer event between two colonies.';
    displayName: 'Transfer Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      outgoingTransfers: $ObjectMetadata.Link<ColonyRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transferId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceColonyId'
       */
      sourceColonyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetColonyId'
       */
      targetColonyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferComplete'
       */
      transferComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferId'
       */
      transferId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferredAt'
       */
      transferredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferredPayload'
       */
      transferredPayload: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TransferRecord';
    status: 'ACTIVE';
    titleProperty: 'transferId';
    type: 'object';
    visibility: undefined;
  };
}

export const TransferRecord = {
  type: 'object',
  apiName: 'TransferRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transferId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TransferRecord',
  },
} satisfies TransferRecord & { internalDoNotUseMetadata: { rid: string } } as TransferRecord;
