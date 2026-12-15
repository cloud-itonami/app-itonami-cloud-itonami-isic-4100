import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerConstructionProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetAmount: {
      displayName: 'BudgetAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectName: {
      displayName: 'ProjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsEnabled: {
      displayName: 'RoboticsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Create a new construction project record under ISIC 4100 with budget, timeline, and robotics gate parameters.
   */
  export interface Params {
    readonly budgetAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly roboticsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new construction project record under ISIC 4100 with budget, timeline, and robotics gate parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerConstructionProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerConstructionProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new construction project record under ISIC 4100 with budget, timeline, and robotics gate parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endDate]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerConstructionProject extends ActionDefinition<registerConstructionProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerConstructionProject';
    description: 'Create a new construction project record under ISIC 4100 with budget, timeline, and robotics gate parameters.';
    displayName: 'Register Construction Project';
    modifiedEntities: {
      ConstructionProject: {
        created: true;
        modified: false;
      };
    };
    parameters: registerConstructionProject.ParamsDefinition;
    rid: 'ri.action.register-construction-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-construction-project';

    signatures: registerConstructionProject.Signatures;
  };
  apiName: 'registerConstructionProject';
  type: 'action';
  unsanitizedApiName: 'register-construction-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerConstructionProject: registerConstructionProject = {
  apiName: 'registerConstructionProject',
  type: 'action',
  unsanitizedApiName: 'register-construction-project',
  osdkMetadata: $osdkMetadata,
};
