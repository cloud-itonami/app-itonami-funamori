import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace connectPlantGrid {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    constructionTimestamp: {
      displayName: 'ConstructionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    facilityName: {
      displayName: 'FacilityName';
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
    gridConnected: {
      displayName: 'GridConnected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ratedCapacityKw: {
      displayName: 'RatedCapacityKw';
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
   * Mark a plant facility as grid-connected after commissioning verification.
   */
  export interface Params {
    readonly constructionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gridConnected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ratedCapacityKw: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a plant facility as grid-connected after commissioning verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: connectPlantGrid.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<connectPlantGrid.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a plant facility as grid-connected after commissioning verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} constructionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [gridConnected]
 * @param {ActionParam.PrimitiveType<"double">} ratedCapacityKw
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface connectPlantGrid extends ActionDefinition<connectPlantGrid.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'connectPlantGrid';
    description: 'Mark a plant facility as grid-connected after commissioning verification.';
    displayName: 'Connect Plant to Grid';
    modifiedEntities: {
      PlantFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: connectPlantGrid.ParamsDefinition;
    rid: 'ri.action.connect-plant-grid';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'connect-plant-grid';

    signatures: connectPlantGrid.Signatures;
  };
  apiName: 'connectPlantGrid';
  type: 'action';
  unsanitizedApiName: 'connect-plant-grid';
  osdkMetadata: typeof $osdkMetadata;
}

export const connectPlantGrid: connectPlantGrid = {
  apiName: 'connectPlantGrid',
  type: 'action',
  unsanitizedApiName: 'connect-plant-grid',
  osdkMetadata: $osdkMetadata,
};
