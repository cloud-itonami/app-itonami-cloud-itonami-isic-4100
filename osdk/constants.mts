export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4100" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-410-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitybuildingconstruction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4100" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Building Construction Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 4100 building construction operations covering project intake, permit workflows, trade dispatch, safety governance, and inspection scheduling." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-building-construction-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionProject": "entityId",
  "PermitWorkflow": "entityId",
  "TradeDispatch": "entityId",
  "SafetyHazard": "entityId",
  "InspectionSchedule": "entityId",
  "BuildingPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-construction-project": {
    "objectType": "ConstructionProject",
    "primaryKey": "entityId"
  },
  "submit-permit-workflow": {
    "objectType": "PermitWorkflow",
    "primaryKey": "entityId"
  },
  "dispatch-trade": {
    "objectType": "TradeDispatch",
    "primaryKey": "entityId"
  },
  "flag-safety-hazard": {
    "objectType": "SafetyHazard",
    "primaryKey": "entityId"
  },
  "schedule-inspection": {
    "objectType": "InspectionSchedule",
    "primaryKey": "entityId"
  },
  "complete-building-phase": {
    "objectType": "BuildingPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
