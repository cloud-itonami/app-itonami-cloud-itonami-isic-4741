import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRetailOrder = defineObject({
  apiName: "RetailOrder",
  displayName: "Retail Order",
  pluralDisplayName: "Retail Orders",
  description: "A customer purchase order for computers, peripheral equipment, or software in a specialized retail store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    customerName: str(),
    totalAmount: dbl(),
    orderDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeInDevice = defineObject({
  apiName: "TradeInDevice",
  displayName: "Trade-In Device",
  pluralDisplayName: "Trade-In Devices",
  description: "A used computer or peripheral device accepted under the buy-back / trade-in-for-credit program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceSerialNumber: str(),
    deviceModel: str(),
    tradeInCreditAmount: dbl(),
    conditionScore: int(),
    receivedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsumerProtectionRule = defineObject({
  apiName: "ConsumerProtectionRule",
  displayName: "Consumer Protection Rule",
  pluralDisplayName: "Consumer Protection Rules",
  description: "A jurisdiction-specific consumer-protection or distance-selling regulation that must be verified before order completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    ruleText: str(),
    effectiveDate: ts(),
    isDistanceSelling: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataErasureMission = defineObject({
  apiName: "DataErasureMission",
  displayName: "Data Erasure Mission",
  pluralDisplayName: "Data Erasure Missions",
  description: "A robot-executed certified data-wipe mission assigned to a trade-in device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionId: str(),
    wipeStandard: str(),
    startedAt: ts(),
    completedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificateOfDataDestruction = defineObject({
  apiName: "CertificateOfDataDestruction",
  displayName: "Certificate of Data Destruction",
  pluralDisplayName: "Certificate of Data Destructions",
  description: "An issued certificate confirming that a trade-in device has undergone certified data erasure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedAt: ts(),
    erasureMethod: str(),
    complianceLevel: str(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeInScreeningReport = defineObject({
  apiName: "TradeInScreeningReport",
  displayName: "Trade-In Screening Report",
  pluralDisplayName: "Trade-In Screening Reports",
  description: "A defect screening report documenting the physical and functional condition assessment of a trade-in device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    defectCount: int(),
    overallCondition: str(),
    requiresRepair: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderContainsTradeInDevice = defineLink({
  apiName: "orderContainsTradeInDevice",
  one: {
    object: objRetailOrder,
    metadata: {
      apiName: "tradeInDevices",
      displayName: "tradeInDevices",
      pluralDisplayName: "tradeInDevices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeInDevice,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTradeInDeviceHasScreeningReport = defineLink({
  apiName: "tradeInDeviceHasScreeningReport",
  one: {
    object: objTradeInDevice,
    metadata: {
      apiName: "screeningReports",
      displayName: "screeningReports",
      pluralDisplayName: "screeningReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeInScreeningReport,
    metadata: {
      apiName: "parentDevice",
      displayName: "parentDevice",
      pluralDisplayName: "parentDevice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTradeInDeviceAssignedErasureMission = defineLink({
  apiName: "tradeInDeviceAssignedErasureMission",
  one: {
    object: objTradeInDevice,
    metadata: {
      apiName: "erasureMissions",
      displayName: "erasureMissions",
      pluralDisplayName: "erasureMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataErasureMission,
    metadata: {
      apiName: "parentDevice",
      displayName: "parentDevice",
      pluralDisplayName: "parentDevice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkErasureMissionYieldsCertificate = defineLink({
  apiName: "erasureMissionYieldsCertificate",
  one: {
    object: objDataErasureMission,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificateOfDataDestruction,
    metadata: {
      apiName: "parentMission",
      displayName: "parentMission",
      pluralDisplayName: "parentMission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderSubjectToProtectionRule = defineLink({
  apiName: "orderSubjectToProtectionRule",
  one: {
    object: objRetailOrder,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsumerProtectionRule,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyConsumerProtection = defineCreateObjectAction({
  objectType: objRetailOrder,
  apiName: "verify-consumer-protection",
  displayName: "Verify Consumer Protection",
  description: "Checks all applicable jurisdiction-specific consumer-protection rules against the order and flags any violations before fulfillment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    customerName: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenTradeInCondition = defineCreateObjectAction({
  objectType: objTradeInDevice,
  apiName: "screen-trade-in-condition",
  displayName: "Screen Trade-In Condition",
  description: "Initiates a defect screening workflow for a trade-in device, producing a condition score and screening report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceSerialNumber: reqStr(),
    deviceModel: reqStr(),
    tradeInCreditAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchErasureMission = defineCreateObjectAction({
  objectType: objDataErasureMission,
  apiName: "launch-erasure-mission",
  displayName: "Launch Erasure Mission",
  description: "Dispatches a robot-executed certified data-wipe mission for a screened trade-in device using the specified erasure standard.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionId: reqStr(),
    wipeStandard: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDestructionCertificate = defineCreateObjectAction({
  objectType: objCertificateOfDataDestruction,
  apiName: "issue-destruction-certificate",
  displayName: "Issue Destruction Certificate",
  description: "Generates and issues a Certificate-of-Data-Destruction upon successful completion and verification of an erasure mission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedAt: reqTs(),
    erasureMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillRetailOrder = defineCreateObjectAction({
  objectType: objRetailOrder,
  apiName: "fulfill-retail-order",
  displayName: "Fulfill Retail Order",
  description: "Marks a retail order as fulfilled after all consumer-protection verifications and trade-in processing steps are complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    customerName: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
