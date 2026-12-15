import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordThermalTestResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    holdDurationSeconds: {
      displayName: 'HoldDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    passStatus: {
      displayName: 'PassStatus';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    peakTemperatureCelsius: {
      displayName: 'PeakTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    testedAt: {
      displayName: 'TestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    testId: {
      displayName: 'TestId';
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
   * Log the outcome of a thermal test including peak temperature, hold duration and pass/fail status.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdDurationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly passStatus: ActionParam.PrimitiveType<'boolean'>;

    readonly peakTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly testedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the outcome of a thermal test including peak temperature, hold duration and pass/fail status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordThermalTestResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordThermalTestResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the outcome of a thermal test including peak temperature, hold duration and pass/fail status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} holdDurationSeconds
 * @param {ActionParam.PrimitiveType<"boolean">} passStatus
 * @param {ActionParam.PrimitiveType<"double">} peakTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [testedAt]
 * @param {ActionParam.PrimitiveType<"string">} testId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordThermalTestResult extends ActionDefinition<recordThermalTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordThermalTestResult';
    description: 'Log the outcome of a thermal test including peak temperature, hold duration and pass/fail status.';
    displayName: 'Record Thermal Test Result';
    modifiedEntities: {
      ThermalTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordThermalTestResult.ParamsDefinition;
    rid: 'ri.action.record-thermal-test-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-thermal-test-result';

    signatures: recordThermalTestResult.Signatures;
  };
  apiName: 'recordThermalTestResult';
  type: 'action';
  unsanitizedApiName: 'record-thermal-test-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordThermalTestResult: recordThermalTestResult = {
  apiName: 'recordThermalTestResult',
  type: 'action',
  unsanitizedApiName: 'record-thermal-test-result',
  osdkMetadata: $osdkMetadata,
};
