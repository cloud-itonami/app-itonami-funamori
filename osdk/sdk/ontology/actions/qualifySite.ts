import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace qualifySite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drawSalinityGl: {
      displayName: 'DrawSalinityGl';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    feedSalinityGl: {
      displayName: 'FeedSalinityGl';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualificationTimestamp: {
      displayName: 'QualificationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalMembraneAreaM2: {
      displayName: 'TotalMembraneAreaM2';
      multiplicity: false;
      nullable: true;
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
   * Register or update a salinity-gradient power site qualification with source-pair hydrological parameters.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drawSalinityGl: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedSalinityGl: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly qualificationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly totalMembraneAreaM2?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register or update a salinity-gradient power site qualification with source-pair hydrological parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: qualifySite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<qualifySite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register or update a salinity-gradient power site qualification with source-pair hydrological parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} drawSalinityGl
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} feedSalinityGl
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [qualificationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"double">} [totalMembraneAreaM2]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface qualifySite extends ActionDefinition<qualifySite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifySite';
    description: 'Register or update a salinity-gradient power site qualification with source-pair hydrological parameters.';
    displayName: 'Qualify Site';
    modifiedEntities: {
      SiteQualification: {
        created: true;
        modified: false;
      };
    };
    parameters: qualifySite.ParamsDefinition;
    rid: 'ri.action.qualify-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'qualify-site';

    signatures: qualifySite.Signatures;
  };
  apiName: 'qualifySite';
  type: 'action';
  unsanitizedApiName: 'qualify-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const qualifySite: qualifySite = {
  apiName: 'qualifySite',
  type: 'action',
  unsanitizedApiName: 'qualify-site',
  osdkMetadata: $osdkMetadata,
};
