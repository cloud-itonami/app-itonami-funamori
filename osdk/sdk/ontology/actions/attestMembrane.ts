import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestMembrane {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrCompliant: {
      displayName: 'AdrCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membraneType: {
      displayName: 'MembraneType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    saltRejectionPercent: {
      displayName: 'SaltRejectionPercent';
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
    waterPermeability: {
      displayName: 'WaterPermeability';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Create or update a membrane attestation record with constitutional compliance verification.
   */
  export interface Params {
    readonly adrCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly attestationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly membraneType: ActionParam.PrimitiveType<'string'>;

    readonly saltRejectionPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waterPermeability: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a membrane attestation record with constitutional compliance verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestMembrane.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestMembrane.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a membrane attestation record with constitutional compliance verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [adrCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} membraneType
 * @param {ActionParam.PrimitiveType<"double">} saltRejectionPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} waterPermeability
 */
export interface attestMembrane extends ActionDefinition<attestMembrane.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestMembrane';
    description: 'Create or update a membrane attestation record with constitutional compliance verification.';
    displayName: 'Attest Membrane';
    modifiedEntities: {
      MembraneAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestMembrane.ParamsDefinition;
    rid: 'ri.action.attest-membrane';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-membrane';

    signatures: attestMembrane.Signatures;
  };
  apiName: 'attestMembrane';
  type: 'action';
  unsanitizedApiName: 'attest-membrane';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestMembrane: attestMembrane = {
  apiName: 'attestMembrane',
  type: 'action',
  unsanitizedApiName: 'attest-membrane',
  osdkMetadata: $osdkMetadata,
};
