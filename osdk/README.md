<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-supplychain — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-supplychain-v1`
- **Display Name**: Itōnami Supply Graph Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `supplyGraphRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `supplyGraphRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SupplyNode` (PK: `entityId`) — A single node in the supply graph, typed as material, assembly, supplier, or company. Each node is identified by a lowercased node-{nodeId} key written to the AT PDS record collect
- `MaterialItem` (PK: `entityId`) — A raw or processed material that can be supplied by a supplier and consumed by an assembly. Maps to the 'material' node kind in the supply graph.
- `AssemblyProduct` (PK: `entityId`) — An assembled product composed of one or more material items. Maps to the 'assembly' node kind in the supply graph.
- `SupplierEntity` (PK: `entityId`) — A registered supplier that provides materials to assemblies. Maps to the 'supplier' node kind. Identity verification is enforced via the verifySupplierIdentity action.
- `CompanyEntity` (PK: `entityId`) — A corporate entity that may own or operate supply nodes. Maps to the 'company' node kind in the supply graph.
- `DependencyEdge` (PK: `entityId`) — A directed edge between two supply nodes carrying a relation type (suppliesMaterial or suppliesAssembly). Keyed as dep-{from}-{relation}-{to} in the AT PDS record collection com.et
