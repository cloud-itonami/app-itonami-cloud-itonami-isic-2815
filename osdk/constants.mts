export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2815" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-281-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ovenfurnaceplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2815" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oven & Furnace Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for industrial oven, furnace and furnace-burner manufacturing plant operations coordination including production batches, thermal testing, equipment maintenance, safety concerns and shipment" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oven-furnace-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "ThermalTestRecord": "testId",
  "EquipmentMaintenanceSchedule": "scheduleId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "orderId",
  "PlantOperator": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "record-thermal-test-result": {
    "objectType": "ThermalTestRecord",
    "primaryKey": "testId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "orderId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
