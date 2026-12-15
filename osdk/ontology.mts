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
  description: "Common governed interface for cloud-itonami/app-itonami-supplychain under ADR-2608130100 and ADR-0093.",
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

export const objSupplyNode = defineObject({
  apiName: "SupplyNode",
  displayName: "Supply Node",
  pluralDisplayName: "Supply Nodes",
  description: "A node in the supply graph representing a material, assembly, supplier, or company entity, identified by a derived PDS record key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeKind: str(),
    displayName: str(),
    riskScore: dbl(),
    isicCode: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyEdge = defineObject({
  apiName: "DependencyEdge",
  displayName: "Dependency Edge",
  pluralDisplayName: "Dependency Edges",
  description: "A directed edge between two supply nodes, carrying a relation type that encodes supply or composition semantics.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    relationType: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    confidence: dbl(),
    registeredAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierEntity = defineObject({
  apiName: "SupplierEntity",
  displayName: "Supplier Entity",
  pluralDisplayName: "Supplier Entitys",
  description: "A specialised supply node of kind 'supplier' that provides materials to assemblies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    countryCode: str(),
    riskScore: dbl(),
    isActive: bool(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialItem = defineObject({
  apiName: "MaterialItem",
  displayName: "Material Item",
  pluralDisplayName: "Material Items",
  description: "A specialised supply node of kind 'material' that can be supplied by suppliers and composed into assemblies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    unitOfMeasure: str(),
    riskScore: dbl(),
    isSubstitutable: bool(),
    firstRegistered: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyProduct = defineObject({
  apiName: "AssemblyProduct",
  displayName: "Assembly Product",
  pluralDisplayName: "Assembly Products",
  description: "A specialised supply node of kind 'assembly' that is composed of one or more materials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    componentCount: int(),
    riskScore: dbl(),
    isProductionReady: bool(),
    lastAssessed: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyEntity = defineObject({
  apiName: "CompanyEntity",
  displayName: "Company Entity",
  pluralDisplayName: "Company Entitys",
  description: "A specialised supply node of kind 'company' representing a corporate entity in the supply graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    isicCode: str(),
    riskScore: dbl(),
    isVerified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSuppliesMaterial = defineLink({
  apiName: "suppliesMaterial",
  one: {
    object: objSupplierEntity,
    metadata: {
      apiName: "suppliedMaterials",
      displayName: "suppliedMaterials",
      pluralDisplayName: "suppliedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialItem,
    metadata: {
      apiName: "supplyingSuppliers",
      displayName: "supplyingSuppliers",
      pluralDisplayName: "supplyingSuppliers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterialInAssembly = defineLink({
  apiName: "materialInAssembly",
  one: {
    object: objMaterialItem,
    metadata: {
      apiName: "assembliesContaining",
      displayName: "assembliesContaining",
      pluralDisplayName: "assembliesContaining",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyProduct,
    metadata: {
      apiName: "componentMaterials",
      displayName: "componentMaterials",
      pluralDisplayName: "componentMaterials",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatedByCompany = defineLink({
  apiName: "operatedByCompany",
  one: {
    object: objSupplierEntity,
    metadata: {
      apiName: "suppliersOf",
      displayName: "suppliersOf",
      pluralDisplayName: "suppliersOf",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyEntity,
    metadata: {
      apiName: "operatingCompanies",
      displayName: "operatingCompanies",
      pluralDisplayName: "operatingCompanies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedByCompany = defineLink({
  apiName: "producedByCompany",
  one: {
    object: objAssemblyProduct,
    metadata: {
      apiName: "assembliesProduced",
      displayName: "assembliesProduced",
      pluralDisplayName: "assembliesProduced",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyEntity,
    metadata: {
      apiName: "producingCompanies",
      displayName: "producingCompanies",
      pluralDisplayName: "producingCompanies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyEdgeLinks = defineLink({
  apiName: "dependencyEdgeLinks",
  one: {
    object: objSupplyNode,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyEdge,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSupplyNode = defineCreateObjectAction({
  objectType: objSupplyNode,
  apiName: "register-supply-node",
  displayName: "Register Supply Node",
  description: "Create a new supply node record on the AT PDS with the given nodeKind, displayName, and initial riskScore.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeKind: reqStr(),
    displayName: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertDependencyEdge = defineCreateObjectAction({
  objectType: objDependencyEdge,
  apiName: "assert-dependency-edge",
  displayName: "Assert Dependency Edge",
  description: "Create a new dependency edge between two existing supply nodes with the specified relationType and confidence.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    relationType: reqStr(),
    sourceNodeId: reqStr(),
    targetNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateNodeRiskScore = defineCreateObjectAction({
  objectType: objSupplyNode,
  apiName: "update-node-risk-score",
  displayName: "Update Node Risk Score",
  description: "Revise the riskScore on an existing supply node and record the assessment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeKind: reqStr(),
    displayName: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySupplierIdentity = defineCreateObjectAction({
  objectType: objSupplierEntity,
  apiName: "verify-supplier-identity",
  displayName: "Verify Supplier Identity",
  description: "Mark a supplier entity as verified and update the lastVerified timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    countryCode: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateSupplier = defineCreateObjectAction({
  objectType: objSupplierEntity,
  apiName: "deactivate-supplier",
  displayName: "Deactivate Supplier",
  description: "Set isActive to false on a supplier entity, flagging it as inactive in the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    countryCode: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
