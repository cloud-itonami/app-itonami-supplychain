export const REPO_FULL_NAME = "cloud-itonami/app-itonami-supplychain" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-supplychain-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.supplygraphregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSupplychain" as const;
export const ONTOLOGY_DISPLAY_NAME = "Supply Graph Registry" as const;
export const ONTOLOGY_SUMMARY = "A supply-graph registry ontology modelling supplier, material, assembly, and company nodes with typed dependency edges and per-node risk scoring, built on AT Protocol PDS records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "DependencyEdge": "edgeId",
  "SupplierEntity": "entityId",
  "MaterialItem": "entityId",
  "AssemblyProduct": "entityId",
  "CompanyEntity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-supply-node": {
    "objectType": "SupplyNode",
    "primaryKey": "entityId"
  },
  "assert-dependency-edge": {
    "objectType": "DependencyEdge",
    "primaryKey": "edgeId"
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
