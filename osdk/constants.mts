export const REPO_FULL_NAME = "cloud-itonami/app-itonami-funamori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-funamori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.funamorisalinitygradient" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFunamori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Funamori Salinity-Gradient Power Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for marine-renewable salinity-gradient power generation (PRO and RED) covering membranes, sites, stacks, and constitutional ADR attestation gates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/funamori-salinity-gradient-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MembraneAttestation": "entityId",
  "SiteQualification": "entityId",
  "StackAssembly": "entityId",
  "SalinityGradientReview": "entityId",
  "PlantFacility": "entityId",
  "DesignMarginRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "attest-membrane": {
    "objectType": "MembraneAttestation",
    "primaryKey": "entityId"
  },
  "qualify-site": {
    "objectType": "SiteQualification",
    "primaryKey": "entityId"
  },
  "commission-stack": {
    "objectType": "StackAssembly",
    "primaryKey": "entityId"
  },
  "conduct-review": {
    "objectType": "SalinityGradientReview",
    "primaryKey": "entityId"
  },
  "evaluate-design-margin": {
    "objectType": "DesignMarginRecord",
    "primaryKey": "entityId"
  },
  "connect-plant-grid": {
    "objectType": "PlantFacility",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
