export const REPO_FULL_NAME = "cloud-itonami/app-itonami-funamori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-funamori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.funamorisalinitygradient" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFunamori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Funamori Salinity-Gradient Power Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for marine-renewable salinity-gradient power generation (PRO and RED) covering site qualification, membrane attestation, stack assembly, plant commissioning, and design-margin evalua" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "funamoriSalinityGradientToRepositoryAnchor",
    "fromObject": "SiteQualification",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "funamoriSalinityGradientToCanonicalParent",
    "fromObject": "SiteQualification",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/funamori-salinity-gradient-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SiteQualification": "entityId",
  "MembraneAttestation": "entityId",
  "StackAssembly": "entityId",
  "PlantFacility": "entityId",
  "DesignMarginRecord": "entityId",
  "SalinityGradientReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "qualify-site": {
    "objectType": "SiteQualification",
    "primaryKey": "entityId"
  },
  "attest-membrane": {
    "objectType": "MembraneAttestation",
    "primaryKey": "entityId"
  },
  "commission-stack": {
    "objectType": "StackAssembly",
    "primaryKey": "entityId"
  },
  "connect-plant-grid": {
    "objectType": "PlantFacility",
    "primaryKey": "entityId"
  },
  "evaluate-design-margin": {
    "objectType": "DesignMarginRecord",
    "primaryKey": "entityId"
  },
  "conduct-review": {
    "objectType": "SalinityGradientReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
