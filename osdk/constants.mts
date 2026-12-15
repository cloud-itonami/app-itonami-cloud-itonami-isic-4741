export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4741" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-474-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.computerretailtradeinerasure" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4741" as const;
export const ONTOLOGY_DISPLAY_NAME = "Computer Retail Trade-In & Certified Data Erasure" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4741 computer retail order fulfillment, per-jurisdiction consumer-protection verification, trade-in device condition screening, robot-executed certified data-erasure missions," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/computer-retail-trade-in-erasure-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailOrder": "entityId",
  "TradeInDevice": "entityId",
  "ConsumerProtectionRule": "entityId",
  "DataErasureMission": "entityId",
  "CertificateOfDataDestruction": "entityId",
  "TradeInScreeningReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-consumer-protection": {
    "objectType": "RetailOrder",
    "primaryKey": "entityId"
  },
  "screen-trade-in-condition": {
    "objectType": "TradeInDevice",
    "primaryKey": "entityId"
  },
  "launch-erasure-mission": {
    "objectType": "DataErasureMission",
    "primaryKey": "entityId"
  },
  "issue-destruction-certificate": {
    "objectType": "CertificateOfDataDestruction",
    "primaryKey": "entityId"
  },
  "fulfill-retail-order": {
    "objectType": "RetailOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
