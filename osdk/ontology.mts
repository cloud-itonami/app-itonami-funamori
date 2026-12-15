import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-funamori under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMembraneAttestation = defineObject({
  apiName: "MembraneAttestation",
  displayName: "Membrane Attestation",
  pluralDisplayName: "Membrane Attestations",
  description: "Constitutional attestation record for a salinity-gradient membrane (PRO TFC or RED SPEEK) per ADR-2605265600.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    membraneType: str(),
    waterPermeability: dbl(),
    saltRejectionPercent: dbl(),
    attestationTimestamp: ts(),
    adrCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteQualification = defineObject({
  apiName: "SiteQualification",
  displayName: "Site Qualification",
  pluralDisplayName: "Site Qualifications",
  description: "Qualification record for a salinity-gradient power generation site including source-pair hydrological data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    drawSalinityGl: dbl(),
    feedSalinityGl: dbl(),
    totalMembraneAreaM2: dbl(),
    qualificationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStackAssembly = defineObject({
  apiName: "StackAssembly",
  displayName: "Stack Assembly",
  pluralDisplayName: "Stack Assemblys",
  description: "Physical stack assembly record for RED or PRO membrane modules deployed at a qualified site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stackType: str(),
    moduleCount: int(),
    powerDensityWperM2: dbl(),
    commissionedTimestamp: ts(),
    operational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalinityGradientReview = defineObject({
  apiName: "SalinityGradientReview",
  displayName: "Salinity Gradient Review",
  pluralDisplayName: "Salinity Gradient Reviews",
  description: "Review record evaluating a salinity-gradient design against ADR constitutional constraints and design margins.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewType: str(),
    gibbsFreeEnergyKj: dbl(),
    designMarginPercent: dbl(),
    reviewTimestamp: ts(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantFacility = defineObject({
  apiName: "PlantFacility",
  displayName: "Plant Facility",
  pluralDisplayName: "Plant Facilitys",
  description: "Physical plant facility record housing stack assemblies and supporting infrastructure for salinity-gradient power generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    ratedCapacityKw: dbl(),
    constructionTimestamp: ts(),
    gridConnected: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignMarginRecord = defineObject({
  apiName: "DesignMarginRecord",
  displayName: "Design Margin Record",
  pluralDisplayName: "Design Margin Records",
  description: "Recorded design margin evaluation against ADR-2605265600 constitutional throwing assertions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrReference: str(),
    marginValue: dbl(),
    thresholdValue: dbl(),
    evaluationTimestamp: ts(),
    pass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasMembraneAttestation = defineLink({
  apiName: "siteHasMembraneAttestation",
  one: {
    object: objSiteQualification,
    metadata: {
      apiName: "membraneAttestations",
      displayName: "membraneAttestations",
      pluralDisplayName: "membraneAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMembraneAttestation,
    metadata: {
      apiName: "siteQualification",
      displayName: "siteQualification",
      pluralDisplayName: "siteQualification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteQualifiesStack = defineLink({
  apiName: "siteQualifiesStack",
  one: {
    object: objSiteQualification,
    metadata: {
      apiName: "stackAssemblies",
      displayName: "stackAssemblies",
      pluralDisplayName: "stackAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStackAssembly,
    metadata: {
      apiName: "siteQualification",
      displayName: "siteQualification",
      pluralDisplayName: "siteQualification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStackHostedByPlant = defineLink({
  apiName: "stackHostedByPlant",
  one: {
    object: objStackAssembly,
    metadata: {
      apiName: "stackAssemblies",
      displayName: "stackAssemblies",
      pluralDisplayName: "stackAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantFacility,
    metadata: {
      apiName: "plantFacility",
      displayName: "plantFacility",
      pluralDisplayName: "plantFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewEvaluatesStack = defineLink({
  apiName: "reviewEvaluatesStack",
  one: {
    object: objSalinityGradientReview,
    metadata: {
      apiName: "stackAssemblies",
      displayName: "stackAssemblies",
      pluralDisplayName: "stackAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStackAssembly,
    metadata: {
      apiName: "salinityGradientReview",
      displayName: "salinityGradientReview",
      pluralDisplayName: "salinityGradientReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewChecksDesignMargin = defineLink({
  apiName: "reviewChecksDesignMargin",
  one: {
    object: objSalinityGradientReview,
    metadata: {
      apiName: "designMarginRecords",
      displayName: "designMarginRecords",
      pluralDisplayName: "designMarginRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignMarginRecord,
    metadata: {
      apiName: "salinityGradientReview",
      displayName: "salinityGradientReview",
      pluralDisplayName: "salinityGradientReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAttestMembrane = defineCreateObjectAction({
  objectType: objMembraneAttestation,
  apiName: "attest-membrane",
  displayName: "Attest Membrane",
  description: "Create or update a membrane attestation record with constitutional compliance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    membraneType: reqStr(),
    waterPermeability: reqDbl(),
    saltRejectionPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifySite = defineCreateObjectAction({
  objectType: objSiteQualification,
  apiName: "qualify-site",
  displayName: "Qualify Site",
  description: "Register or update a salinity-gradient power site qualification with source-pair hydrological parameters.",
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

export const actionCommissionStack = defineCreateObjectAction({
  objectType: objStackAssembly,
  apiName: "commission-stack",
  displayName: "Commission Stack",
  description: "Commission a new membrane stack assembly and set it operational.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stackType: reqStr(),
    moduleCount: reqInt(),
    powerDensityWperM2: reqDbl(),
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
  description: "Execute a salinity-gradient design review against ADR constitutional constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewType: reqStr(),
    gibbsFreeEnergyKj: reqDbl(),
    designMarginPercent: reqDbl(),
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
  description: "Compute and record a design margin evaluation against constitutional throwing assertions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adrReference: reqStr(),
    marginValue: reqDbl(),
    thresholdValue: reqDbl(),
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
  description: "Mark a plant facility as grid-connected after commissioning verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    ratedCapacityKw: reqDbl(),
    constructionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
