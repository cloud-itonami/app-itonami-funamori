import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commissionStack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionedTimestamp: {
      displayName: 'CommissionedTimestamp';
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
    moduleCount: {
      displayName: 'ModuleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    operational: {
      displayName: 'Operational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    powerDensityWperM2: {
      displayName: 'PowerDensityWperM2';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    stackType: {
      displayName: 'StackType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Commission a new membrane stack assembly and set it operational.
   */
  export interface Params {
    readonly commissionedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly moduleCount: ActionParam.PrimitiveType<'integer'>;

    readonly operational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly powerDensityWperM2: ActionParam.PrimitiveType<'double'>;

    readonly stackType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commission a new membrane stack assembly and set it operational.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commissionStack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commissionStack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commission a new membrane stack assembly and set it operational.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} moduleCount
 * @param {ActionParam.PrimitiveType<"boolean">} [operational]
 * @param {ActionParam.PrimitiveType<"double">} powerDensityWperM2
 * @param {ActionParam.PrimitiveType<"string">} stackType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commissionStack extends ActionDefinition<commissionStack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionStack';
    description: 'Commission a new membrane stack assembly and set it operational.';
    displayName: 'Commission Stack';
    modifiedEntities: {
      StackAssembly: {
        created: true;
        modified: false;
      };
    };
    parameters: commissionStack.ParamsDefinition;
    rid: 'ri.action.commission-stack';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commission-stack';

    signatures: commissionStack.Signatures;
  };
  apiName: 'commissionStack';
  type: 'action';
  unsanitizedApiName: 'commission-stack';
  osdkMetadata: typeof $osdkMetadata;
}

export const commissionStack: commissionStack = {
  apiName: 'commissionStack',
  type: 'action',
  unsanitizedApiName: 'commission-stack',
  osdkMetadata: $osdkMetadata,
};
