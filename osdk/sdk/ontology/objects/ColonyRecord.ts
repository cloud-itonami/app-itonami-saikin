import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LocationRecord } from './LocationRecord.js';
import type { ProbeRecord } from './ProbeRecord.js';
import type { TransferRecord } from './TransferRecord.js';
import type { LyseRecord } from './LyseRecord.js';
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

export namespace ColonyRecord {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'colonyId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'formedAt'
    | 'governanceStatus'
    | 'isAlive'
    | 'locationId'
    | 'lyseId'
    | 'ontologyVerificationState'
    | 'originProbeId'
    | 'repositoryAnchorId'
    | 'signalPayload'
    | 'transferId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly colonies: LocationRecord.ObjectSet;
    readonly derivedProbes: ProbeRecord.ObjectSet;
    readonly sourceColony: $SingleLinkAccessor<TransferRecord>;
    readonly targetColony: $SingleLinkAccessor<LyseRecord>;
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
     *   display name: 'ColonyId'
     */
    readonly colonyId: $PropType['string'];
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
     *   display name: 'FormedAt'
     */
    readonly formedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAlive'
     */
    readonly isAlive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LocationId'
     */
    readonly locationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LyseId'
     */
    readonly lyseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginProbeId'
     */
    readonly originProbeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalPayload'
     */
    readonly signalPayload: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferId'
     */
    readonly transferId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ColonyRecord, ColonyRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColonyRecord.Props = keyof ColonyRecord.Props,
  > = $Osdk.Instance<ColonyRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColonyRecord.Props = keyof ColonyRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ColonyRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ColonyRecord';
  primaryKeyApiName: 'colonyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ColonyRecord.ObjectSet;
    props: ColonyRecord.Props;
    linksType: ColonyRecord.Links;
    strictProps: ColonyRecord.StrictProps;
    requiredProps: 'colonyId';
    apiName: 'ColonyRecord';
    description: 'A bacterial colony formed at a probed location, carrying initial signal data.';
    displayName: 'Colony Record';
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
      colonies: $ObjectMetadata.Link<LocationRecord, true>;
      derivedProbes: $ObjectMetadata.Link<ProbeRecord, true>;
      sourceColony: $ObjectMetadata.Link<TransferRecord, false>;
      targetColony: $ObjectMetadata.Link<LyseRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'colonyId';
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
       *   display name: 'ColonyId'
       */
      colonyId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'FormedAt'
       */
      formedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAlive'
       */
      isAlive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LocationId'
       */
      locationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LyseId'
       */
      lyseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginProbeId'
       */
      originProbeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalPayload'
       */
      signalPayload: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferId'
       */
      transferId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ColonyRecord';
    status: 'ACTIVE';
    titleProperty: 'colonyId';
    type: 'object';
    visibility: undefined;
  };
}

export const ColonyRecord = {
  type: 'object',
  apiName: 'ColonyRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'colonyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ColonyRecord',
  },
} satisfies ColonyRecord & { internalDoNotUseMetadata: { rid: string } } as ColonyRecord;
