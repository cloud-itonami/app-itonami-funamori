import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSiteQualification = defineObject({
  apiName: "SiteQualification",
  displayName: "Site Qualification",
  pluralDisplayName: "Site Qualifications",
  description: "Qualified river-sea source pair for salinity-gradient power generation, bound to ADR-2605265600 constitutional gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    drawSalinityGl: dbl(),
    feedSalinityGl: dbl(),
    qualified: bool(),
    qualificationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMembraneAttestation = defineObject({
  apiName: "MembraneAttestation",
  displayName: "Membrane Attestation",
  pluralDisplayName: "Membrane Attestations",
  description: "Attestation record for a forward-osmosis or reverse-electrodialysis membrane, validating material and performance against ADR specifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    membraneType: str(),
    materialDescription: str(),
    powerDensityWpm2: dbl(),
    attested: bool(),
    attestationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStackAssembly = defineObject({
  apiName: "StackAssembly",
  displayName: "Stack Assembly",
  pluralDisplayName: "Stack Assemblys",
  description: "Physical stack assembly of membranes and spacers for a salinity-gradient power cell, tracking commissioning state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stackId: str(),
    membraneCount: int(),
    commissioned: bool(),
    commissionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantFacility = defineObject({
  apiName: "PlantFacility",
  displayName: "Plant Facility",
  pluralDisplayName: "Plant Facilitys",
  description: "Physical plant facility housing stack assemblies and grid interconnection, representing the operational power-generation site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    ratedCapacityKw: dbl(),
    gridConnected: bool(),
    gridConnectionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignMarginRecord = defineObject({
  apiName: "DesignMarginRecord",
  displayName: "Design Margin Record",
  pluralDisplayName: "Design Margin Records",
  description: "Evaluated design margin for a salinity-gradient system, comparing theoretical and achieved performance against ADR constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    theoreticalPowerKw: dbl(),
    achievedPowerKw: dbl(),
    marginRatio: dbl(),
    evaluationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalinityGradientReview = defineObject({
  apiName: "SalinityGradientReview",
  displayName: "Salinity Gradient Review",
  pluralDisplayName: "Salinity Gradient Reviews",
  description: "Governed review record for a salinity-gradient power project, aggregating site, membrane, and stack evaluations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewTitle: str(),
    reviewStatus: str(),
    reviewerNotes: str(),
    reviewTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteQualifiesPlant = defineLink({
  apiName: "siteQualifiesPlant",
  one: {
    object: objSiteQualification,
    metadata: {
      apiName: "qualifiedPlants",
      displayName: "qualifiedPlants",
      pluralDisplayName: "qualifiedPlants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantFacility,
    metadata: {
      apiName: "qualifyingSites",
      displayName: "qualifyingSites",
      pluralDisplayName: "qualifyingSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMembraneEquippedStack = defineLink({
  apiName: "membraneEquippedStack",
  one: {
    object: objMembraneAttestation,
    metadata: {
      apiName: "equippedStacks",
      displayName: "equippedStacks",
      pluralDisplayName: "equippedStacks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStackAssembly,
    metadata: {
      apiName: "membranes",
      displayName: "membranes",
      pluralDisplayName: "membranes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStackHousedInPlant = defineLink({
  apiName: "stackHousedInPlant",
  one: {
    object: objStackAssembly,
    metadata: {
      apiName: "housedStacks",
      displayName: "housedStacks",
      pluralDisplayName: "housedStacks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantFacility,
    metadata: {
      apiName: "hostingPlant",
      displayName: "hostingPlant",
      pluralDisplayName: "hostingPlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversPlant = defineLink({
  apiName: "reviewCoversPlant",
  one: {
    object: objSalinityGradientReview,
    metadata: {
      apiName: "coveredPlants",
      displayName: "coveredPlants",
      pluralDisplayName: "coveredPlants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantFacility,
    metadata: {
      apiName: "reviews",
      displayName: "reviews",
      pluralDisplayName: "reviews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignMarginForStack = defineLink({
  apiName: "designMarginForStack",
  one: {
    object: objDesignMarginRecord,
    metadata: {
      apiName: "marginRecords",
      displayName: "marginRecords",
      pluralDisplayName: "marginRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStackAssembly,
    metadata: {
      apiName: "marginSubject",
      displayName: "marginSubject",
      pluralDisplayName: "marginSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "funamoriSalinityGradientToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "funamoriSalinityGradientGovernedRecords",
      displayName: "funamoriSalinityGradientGovernedRecords",
      pluralDisplayName: "funamoriSalinityGradientGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteQualification,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "funamoriSalinityGradientToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "funamoriSalinityGradientDomainItems",
      displayName: "funamoriSalinityGradientDomainItems",
      pluralDisplayName: "funamoriSalinityGradientDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteQualification,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionQualifySite = defineCreateObjectAction({
  objectType: objSiteQualification,
  apiName: "qualify-site",
  displayName: "Qualify Site",
  description: "Evaluate a river-sea source pair against ADR-2605265600 constitutional gates and mark the site as qualified or rejected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    drawSalinityGl: reqDbl(),
    feedSalinityGl: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestMembrane = defineCreateObjectAction({
  objectType: objMembraneAttestation,
  apiName: "attest-membrane",
  displayName: "Attest Membrane",
  description: "Record membrane performance data and bind a SHA-256 validation digest to the attestation for governed execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    membraneType: reqStr(),
    materialDescription: reqStr(),
    powerDensityWpm2: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionStack = defineCreateObjectAction({
  objectType: objStackAssembly,
  apiName: "commission-stack",
  displayName: "Commission Stack",
  description: "Mark a stack assembly as commissioned after all membrane attestations and design margins are verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stackId: reqStr(),
    membraneCount: reqInt(),
    commissioned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConnectPlantGrid = defineCreateObjectAction({
  objectType: objPlantFacility,
  apiName: "connect-plant-grid",
  displayName: "Connect Plant to Grid",
  description: "Record grid interconnection for a plant facility, requiring all housed stacks to be commissioned.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    ratedCapacityKw: reqDbl(),
    gridConnected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateDesignMargin = defineCreateObjectAction({
  objectType: objDesignMarginRecord,
  apiName: "evaluate-design-margin",
  displayName: "Evaluate Design Margin",
  description: "Compute the margin ratio between theoretical and achieved power for a stack assembly per ADR formulas.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    theoreticalPowerKw: reqDbl(),
    achievedPowerKw: reqDbl(),
    marginRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductReview = defineCreateObjectAction({
  objectType: objSalinityGradientReview,
  apiName: "conduct-review",
  displayName: "Conduct Review",
  description: "Advance a salinity-gradient review through its lifecycle states with reviewer notes and status transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewTitle: reqStr(),
    reviewStatus: reqStr(),
    reviewerNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
