export const REPO_FULL_NAME = "cloud-itonami/app-itonami-supplychain" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-supplychain-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.supplygraphregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSupplychain" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itōnami Supply Graph Registry" as const;
export const ONTOLOGY_SUMMARY = "A supply-graph registry ontology modelling supplier, material, assembly, company, and dependency-edge nodes with per-node risk scoring, built on AT Protocol PDS record collections." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "supplyGraphRegistryToRepositoryAnchor",
    "fromObject": "SupplyNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "supplyGraphRegistryToCanonicalParent",
    "fromObject": "SupplyNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/supply-graph-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupplyNode": "entityId",
  "MaterialItem": "entityId",
  "AssemblyProduct": "entityId",
  "SupplierEntity": "entityId",
  "CompanyEntity": "entityId",
  "DependencyEdge": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-supply-node": {
    "objectType": "SupplyNode",
    "primaryKey": "entityId"
  },
  "update-node-risk-score": {
    "objectType": "SupplyNode",
    "primaryKey": "entityId"
  },
  "verify-supplier-identity": {
    "objectType": "SupplierEntity",
    "primaryKey": "entityId"
  },
  "deactivate-supplier": {
    "objectType": "SupplierEntity",
    "primaryKey": "entityId"
  },
  "assert-dependency-edge": {
    "objectType": "DependencyEdge",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
