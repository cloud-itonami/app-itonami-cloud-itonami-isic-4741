import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenTradeInCondition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conditionScore: {
      displayName: 'ConditionScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deviceModel: {
      displayName: 'DeviceModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceSerialNumber: {
      displayName: 'DeviceSerialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    receivedDate: {
      displayName: 'ReceivedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tradeInCreditAmount: {
      displayName: 'TradeInCreditAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Initiates a defect screening workflow for a trade-in device, producing a condition score and screening report.
   */
  export interface Params {
    readonly conditionScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceModel: ActionParam.PrimitiveType<'string'>;

    readonly deviceSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly receivedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tradeInCreditAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a defect screening workflow for a trade-in device, producing a condition score and screening report.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenTradeInCondition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenTradeInCondition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a defect screening workflow for a trade-in device, producing a condition score and screening report.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [conditionScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceModel
 * @param {ActionParam.PrimitiveType<"string">} deviceSerialNumber
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedDate]
 * @param {ActionParam.PrimitiveType<"double">} tradeInCreditAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenTradeInCondition extends ActionDefinition<screenTradeInCondition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenTradeInCondition';
    description: 'Initiates a defect screening workflow for a trade-in device, producing a condition score and screening report.';
    displayName: 'Screen Trade-In Condition';
    modifiedEntities: {
      TradeInDevice: {
        created: true;
        modified: false;
      };
    };
    parameters: screenTradeInCondition.ParamsDefinition;
    rid: 'ri.action.screen-trade-in-condition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-trade-in-condition';

    signatures: screenTradeInCondition.Signatures;
  };
  apiName: 'screenTradeInCondition';
  type: 'action';
  unsanitizedApiName: 'screen-trade-in-condition';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenTradeInCondition: screenTradeInCondition = {
  apiName: 'screenTradeInCondition',
  type: 'action',
  unsanitizedApiName: 'screen-trade-in-condition',
  osdkMetadata: $osdkMetadata,
};
