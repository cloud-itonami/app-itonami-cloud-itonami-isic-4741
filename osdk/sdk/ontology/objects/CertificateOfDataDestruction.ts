import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DataErasureMission } from './DataErasureMission.js';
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

export namespace CertificateOfDataDestruction {
  export type PropertyKeys =
    | 'certificateNumber'
    | 'complianceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'erasureMethod'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedAt'
    | 'isValid'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentMission: $SingleLinkAccessor<DataErasureMission>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificateNumber'
     */
    readonly certificateNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceLevel'
     */
    readonly complianceLevel: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ErasureMethod'
     */
    readonly erasureMethod: $PropType['string'] | undefined;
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
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsValid'
     */
    readonly isValid: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CertificateOfDataDestruction, CertificateOfDataDestruction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CertificateOfDataDestruction.Props = keyof CertificateOfDataDestruction.Props,
  > = $Osdk.Instance<CertificateOfDataDestruction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CertificateOfDataDestruction.Props = keyof CertificateOfDataDestruction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CertificateOfDataDestruction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CertificateOfDataDestruction';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CertificateOfDataDestruction.ObjectSet;
    props: CertificateOfDataDestruction.Props;
    linksType: CertificateOfDataDestruction.Links;
    strictProps: CertificateOfDataDestruction.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CertificateOfDataDestruction';
    description: 'An issued certificate confirming that a trade-in device has undergone certified data erasure.';
    displayName: 'Certificate of Data Destruction';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentMission: $ObjectMetadata.Link<DataErasureMission, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificateNumber'
       */
      certificateNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceLevel'
       */
      complianceLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ErasureMethod'
       */
      erasureMethod: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsValid'
       */
      isValid: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.CertificateOfDataDestruction';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CertificateOfDataDestruction = {
  type: 'object',
  apiName: 'CertificateOfDataDestruction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CertificateOfDataDestruction',
  },
} satisfies CertificateOfDataDestruction & {
  internalDoNotUseMetadata: { rid: string };
} as CertificateOfDataDestruction;
