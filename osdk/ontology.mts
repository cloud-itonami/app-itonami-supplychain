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

export const objSupplyNode = defineObject({
  apiName: "SupplyNode",
  displayName: "Supply Node",
  pluralDisplayName: "Supply Nodes",
  description: "A single node in the supply graph, typed as material, assembly, supplier, or company. Each node is identified by a lowercased node-{nodeId} key written to the AT PDS record collect",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeKind: str(),
    riskScore: dbl(),
    isRegistered: bool(),
    registeredAt: ts(),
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

export const objMaterialItem = defineObject({
  apiName: "MaterialItem",
  displayName: "Material Item",
  pluralDisplayName: "Material Items",
  description: "A raw or processed material that can be supplied by a supplier and consumed by an assembly. Maps to the 'material' node kind in the supply graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    unitOfMeasure: str(),
    riskScore: dbl(),
    lastUpdated: ts(),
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

export const objAssemblyProduct = defineObject({
  apiName: "AssemblyProduct",
  displayName: "Assembly Product",
  pluralDisplayName: "Assembly Products",
  description: "An assembled product composed of one or more material items. Maps to the 'assembly' node kind in the supply graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    billOfMaterialsCount: int(),
    riskScore: dbl(),
    lastUpdated: ts(),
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

export const objSupplierEntity = defineObject({
  apiName: "SupplierEntity",
  displayName: "Supplier Entity",
  pluralDisplayName: "Supplier Entitys",
  description: "A registered supplier that provides materials to assemblies. Maps to the 'supplier' node kind. Identity verification is enforced via the verifySupplierIdentity action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    identityVerified: bool(),
    isActive: bool(),
    riskScore: dbl(),
    deactivatedAt: ts(),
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

export const objCompanyEntity = defineObject({
  apiName: "CompanyEntity",
  displayName: "Company Entity",
  pluralDisplayName: "Company Entitys",
  description: "A corporate entity that may own or operate supply nodes. Maps to the 'company' node kind in the supply graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    isicCode: str(),
    riskScore: dbl(),
    lastUpdated: ts(),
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

export const objDependencyEdge = defineObject({
  apiName: "DependencyEdge",
  displayName: "Dependency Edge",
  pluralDisplayName: "Dependency Edges",
  description: "A directed edge between two supply nodes carrying a relation type (suppliesMaterial or suppliesAssembly). Keyed as dep-{from}-{relation}-{to} in the AT PDS record collection com.et",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relationType: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    edgeWeight: dbl(),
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

export const linkSuppliesMaterialEdge = defineLink({
  apiName: "suppliesMaterialEdge",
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

export const linkAssemblyConsumesMaterial = defineLink({
  apiName: "assemblyConsumesMaterial",
  one: {
    object: objAssemblyProduct,
    metadata: {
      apiName: "consumedMaterials",
      displayName: "consumedMaterials",
      pluralDisplayName: "consumedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialItem,
    metadata: {
      apiName: "consumingAssemblies",
      displayName: "consumingAssemblies",
      pluralDisplayName: "consumingAssemblies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyEdgeLink = defineLink({
  apiName: "dependencyEdgeLink",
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

export const linkCompanyOperatesNode = defineLink({
  apiName: "companyOperatesNode",
  one: {
    object: objCompanyEntity,
    metadata: {
      apiName: "operatedNodes",
      displayName: "operatedNodes",
      pluralDisplayName: "operatedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyNode,
    metadata: {
      apiName: "operatingCompany",
      displayName: "operatingCompany",
      pluralDisplayName: "operatingCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierProvidesToAssembly = defineLink({
  apiName: "supplierProvidesToAssembly",
  one: {
    object: objSupplierEntity,
    metadata: {
      apiName: "suppliedAssemblies",
      displayName: "suppliedAssemblies",
      pluralDisplayName: "suppliedAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyProduct,
    metadata: {
      apiName: "receivingAssemblies",
      displayName: "receivingAssemblies",
      pluralDisplayName: "receivingAssemblies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "supplyGraphRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "supplyGraphRegistryGovernedRecords",
      displayName: "supplyGraphRegistryGovernedRecords",
      pluralDisplayName: "supplyGraphRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyNode,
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
  apiName: "supplyGraphRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "supplyGraphRegistryDomainItems",
      displayName: "supplyGraphRegistryDomainItems",
      pluralDisplayName: "supplyGraphRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSupplyNode = defineCreateObjectAction({
  objectType: objSupplyNode,
  apiName: "register-supply-node",
  displayName: "Register Supply Node",
  description: "Registers a new supply node (material, assembly, supplier, or company) into the registry, writing the record to the AT PDS collection com.etzhayyim.apps.supplychain.node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeKind: reqStr(),
    riskScore: reqDbl(),
    isRegistered: reqBool(),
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
  description: "Updates the riskScore property on an existing supply node, recalculating aggregate scores for dependent assemblies if needed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeKind: reqStr(),
    riskScore: reqDbl(),
    isRegistered: reqBool(),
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
  description: "Marks a supplier entity as identity-verified after passing the verification workflow, setting identityVerified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    identityVerified: reqBool(),
    isActive: reqBool(),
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
  description: "Deactivates a supplier entity by setting isActive to false and recording the deactivatedAt timestamp, preventing new dependency edges from being created.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    identityVerified: reqBool(),
    isActive: reqBool(),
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
  description: "Creates or updates a dependency edge between two supply nodes, validating that both source and target nodes exist and are active in the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
