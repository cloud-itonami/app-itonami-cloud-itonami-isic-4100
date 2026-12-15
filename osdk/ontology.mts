import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4100 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConstructionProject = defineObject({
  apiName: "ConstructionProject",
  displayName: "Construction Project",
  pluralDisplayName: "Construction Projects",
  description: "A building construction project managed under ISIC 4100, representing the housing vertical of the衣食住 scaffold batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    isicCode: str(),
    budgetAmount: dbl(),
    startDate: ts(),
    endDate: ts(),
    roboticsEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPermitWorkflow = defineObject({
  apiName: "PermitWorkflow",
  displayName: "Permit Workflow",
  pluralDisplayName: "Permit Workflows",
  description: "Jurisdiction-specific building code permit assembly and approval workflow attached to a construction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    permitType: str(),
    submissionDate: ts(),
    approvalDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeDispatch = defineObject({
  apiName: "TradeDispatch",
  displayName: "Trade Dispatch",
  pluralDisplayName: "Trade Dispatchs",
  description: "Assignment of a specific trade (electrician, plumber, mason) to a construction project phase via the yoro-supply procurement shape.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tradeCategory: str(),
    dispatchDate: ts(),
    estimatedHours: int(),
    costEstimate: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyHazard = defineObject({
  apiName: "SafetyHazard",
  displayName: "Safety Hazard",
  pluralDisplayName: "Safety Hazards",
  description: "A flagged safety hazard or risk condition identified during construction site operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardType: str(),
    severityLevel: int(),
    detectedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionSchedule = defineObject({
  apiName: "InspectionSchedule",
  displayName: "Inspection Schedule",
  pluralDisplayName: "Inspection Schedules",
  description: "Scheduled building inspection event tied to a construction project phase and permit workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    passed: bool(),
    inspectorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingPhase = defineObject({
  apiName: "BuildingPhase",
  displayName: "Building Phase",
  pluralDisplayName: "Building Phases",
  description: "A discrete construction phase within a building project, modeled after the phase.cljk module in the building domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectPermits = defineLink({
  apiName: "projectPermits",
  one: {
    object: objConstructionProject,
    metadata: {
      apiName: "permits",
      displayName: "permits",
      pluralDisplayName: "permits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitWorkflow,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectPhases = defineLink({
  apiName: "projectPhases",
  one: {
    object: objConstructionProject,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingPhase,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseTradeDispatches = defineLink({
  apiName: "phaseTradeDispatches",
  one: {
    object: objBuildingPhase,
    metadata: {
      apiName: "tradeDispatches",
      displayName: "tradeDispatches",
      pluralDisplayName: "tradeDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeDispatch,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseSafetyHazards = defineLink({
  apiName: "phaseSafetyHazards",
  one: {
    object: objBuildingPhase,
    metadata: {
      apiName: "safetyHazards",
      displayName: "safetyHazards",
      pluralDisplayName: "safetyHazards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyHazard,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseInspections = defineLink({
  apiName: "phaseInspections",
  one: {
    object: objBuildingPhase,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionSchedule,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterConstructionProject = defineCreateObjectAction({
  objectType: objConstructionProject,
  apiName: "register-construction-project",
  displayName: "Register Construction Project",
  description: "Create a new construction project record under ISIC 4100 with budget, timeline, and robotics gate parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    isicCode: reqStr(),
    budgetAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPermitWorkflow = defineCreateObjectAction({
  objectType: objPermitWorkflow,
  apiName: "submit-permit-workflow",
  displayName: "Submit Permit Workflow",
  description: "Submit a jurisdiction-specific building code permit application for a construction project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    permitType: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchTrade = defineCreateObjectAction({
  objectType: objTradeDispatch,
  apiName: "dispatch-trade",
  displayName: "Dispatch Trade",
  description: "Assign a trade to a building phase via the yoro-supply procurement shape for labor coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tradeCategory: reqStr(),
    dispatchDate: reqTs(),
    estimatedHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyHazard = defineCreateObjectAction({
  objectType: objSafetyHazard,
  apiName: "flag-safety-hazard",
  displayName: "Flag Safety Hazard",
  description: "Record a newly detected safety hazard on a construction site with severity classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardType: reqStr(),
    severityLevel: reqInt(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleInspection = defineCreateObjectAction({
  objectType: objInspectionSchedule,
  apiName: "schedule-inspection",
  displayName: "Schedule Inspection",
  description: "Create an inspection event for a building phase tied to permit compliance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteBuildingPhase = defineCreateObjectAction({
  objectType: objBuildingPhase,
  apiName: "complete-building-phase",
  displayName: "Complete Building Phase",
  description: "Mark a construction phase as complete, triggering downstream inspection and permit closure workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
