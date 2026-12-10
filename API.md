# API Reference <a name="API Reference" id="api-reference"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AuroraDatabaseCreateMigrator <a name="AuroraDatabaseCreateMigrator" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

CDK construct that provisions a PostgreSQL migrator user on an Aurora cluster using a custom resource backed by the RDS Data API.

On Create, the handler creates a `LOGIN` role from
{@link AuroraDatabaseCreateMigratorProps.migratorUserCredentials} when the
role is missing, grants `CONNECT` on the database, grants membership in
{@link AuroraDatabaseCreateMigratorProps.ownerUsername}, sets the session
role to that owner, and sets `search_path` to
{@link AuroraDatabaseCreateMigratorProps.schemaName}. Objects the migrator
creates are owned by the owner role, so owner default privileges apply.
Role creation is idempotent when the username already exists.

The master username is derived from the `username` field of
{@link AuroraDatabaseCreateMigratorProps.dbMasterUserCredentials} through a
Secrets Manager dynamic reference; callers do not pass it explicitly.

Ensure {@link AuroraDatabaseCreateMigratorProps.ownerUsername} and
{@link AuroraDatabaseCreateMigratorProps.schemaName} already exist (for
example via {@link AuroraDatabaseCreateOwner } and
{@link AuroraDatabaseCreateSchema }) before this resource runs.

The handler is a singleton Lambda shared with the other bootstrap constructs
in the same stack.

#### Initializers <a name="Initializers" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.Initializer"></a>

```typescript
import { AuroraDatabaseCreateMigrator } from 'rds-aurora-bootstrapper'

new AuroraDatabaseCreateMigrator(scope: Construct, id: string, props: AuroraDatabaseCreateMigratorProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | - Parent construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.Initializer.parameter.id">id</a></code> | <code>string</code> | - Construct identifier. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.Initializer.parameter.props">props</a></code> | <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps">AuroraDatabaseCreateMigratorProps</a></code> | - Configuration for the migrator user. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

Parent construct.

---

##### `id`<sup>Required</sup> <a name="id" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.Initializer.parameter.id"></a>

- *Type:* string

Construct identifier.

---

##### `props`<sup>Required</sup> <a name="props" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.Initializer.parameter.props"></a>

- *Type:* <a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps">AuroraDatabaseCreateMigratorProps</a>

Configuration for the migrator user.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.isConstruct"></a>

```typescript
import { AuroraDatabaseCreateMigrator } from 'rds-aurora-bootstrapper'

AuroraDatabaseCreateMigrator.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |

---

##### `node`<sup>Required</sup> <a name="node" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigrator.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---


### AuroraDatabaseCreateOwner <a name="AuroraDatabaseCreateOwner" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

CDK construct that provisions a PostgreSQL owner role on an Aurora cluster using a custom resource backed by the RDS Data API.

On Create, the handler creates a `NOLOGIN NOINHERIT` role when
{@link AuroraDatabaseCreateOwnerProps.ownerUsername} is missing, and grants
that role to the master user. Role creation is idempotent when the username
already exists.

The master username is derived from the `username` field of
{@link AuroraDatabaseCreateOwnerProps.dbMasterUserCredentials} through a
Secrets Manager dynamic reference; callers do not pass it explicitly.

The handler is a singleton Lambda shared with the other bootstrap constructs
in the same stack.

#### Initializers <a name="Initializers" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.Initializer"></a>

```typescript
import { AuroraDatabaseCreateOwner } from 'rds-aurora-bootstrapper'

new AuroraDatabaseCreateOwner(scope: Construct, id: string, props: AuroraDatabaseCreateOwnerProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | - Parent construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.Initializer.parameter.id">id</a></code> | <code>string</code> | - Construct identifier. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.Initializer.parameter.props">props</a></code> | <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps">AuroraDatabaseCreateOwnerProps</a></code> | - Configuration for the database owner role. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

Parent construct.

---

##### `id`<sup>Required</sup> <a name="id" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.Initializer.parameter.id"></a>

- *Type:* string

Construct identifier.

---

##### `props`<sup>Required</sup> <a name="props" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.Initializer.parameter.props"></a>

- *Type:* <a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps">AuroraDatabaseCreateOwnerProps</a>

Configuration for the database owner role.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.isConstruct"></a>

```typescript
import { AuroraDatabaseCreateOwner } from 'rds-aurora-bootstrapper'

AuroraDatabaseCreateOwner.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |

---

##### `node`<sup>Required</sup> <a name="node" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwner.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---


### AuroraDatabaseCreateSchema <a name="AuroraDatabaseCreateSchema" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

CDK construct that provisions a PostgreSQL schema on an Aurora cluster using a custom resource backed by the RDS Data API.

On Create, the handler creates the schema (if missing), assigns ownership to
{@link AuroraDatabaseCreateSchemaProps.ownerUsername}, and optionally drops
the `public` schema. The master username is derived from the `username` field
of {@link AuroraDatabaseCreateSchemaProps.dbMasterUserCredentials} through a
Secrets Manager dynamic reference; callers do not pass it explicitly.

Ensure {@link AuroraDatabaseCreateSchemaProps.ownerUsername} already exists
(for example via {@link AuroraDatabaseCreateOwner }) before this resource runs.

The handler is a singleton Lambda shared with the other bootstrap constructs
in the same stack.

#### Initializers <a name="Initializers" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.Initializer"></a>

```typescript
import { AuroraDatabaseCreateSchema } from 'rds-aurora-bootstrapper'

new AuroraDatabaseCreateSchema(scope: Construct, id: string, props: AuroraDatabaseCreateSchemaProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | - Parent construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.Initializer.parameter.id">id</a></code> | <code>string</code> | - Construct identifier. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.Initializer.parameter.props">props</a></code> | <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps">AuroraDatabaseCreateSchemaProps</a></code> | - Configuration for the database schema. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

Parent construct.

---

##### `id`<sup>Required</sup> <a name="id" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.Initializer.parameter.id"></a>

- *Type:* string

Construct identifier.

---

##### `props`<sup>Required</sup> <a name="props" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.Initializer.parameter.props"></a>

- *Type:* <a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps">AuroraDatabaseCreateSchemaProps</a>

Configuration for the database schema.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.isConstruct"></a>

```typescript
import { AuroraDatabaseCreateSchema } from 'rds-aurora-bootstrapper'

AuroraDatabaseCreateSchema.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |

---

##### `node`<sup>Required</sup> <a name="node" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchema.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---


### AuroraDatabaseCreateUser <a name="AuroraDatabaseCreateUser" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

CDK construct that provisions a PostgreSQL application user on an Aurora cluster using a custom resource backed by the RDS Data API.

On Create, the handler creates a `LOGIN` role from
{@link AuroraDatabaseCreateUserProps.targetUserCredentials} when the role is
missing, grants `CONNECT` on the database, `USAGE` on the schema, DML on
existing tables, `USAGE` and `SELECT` on existing sequences, and default
privileges for future tables and sequences owned by
{@link AuroraDatabaseCreateUserProps.ownerUsername}. Role creation is
idempotent when the username already exists.

The master username is derived from the `username` field of
{@link AuroraDatabaseCreateUserProps.dbMasterUserCredentials} through a
Secrets Manager dynamic reference; callers do not pass it explicitly.

Ensure {@link AuroraDatabaseCreateUserProps.ownerUsername} and
{@link AuroraDatabaseCreateUserProps.schemaName} already exist (for example
via {@link AuroraDatabaseCreateOwner } and {@link AuroraDatabaseCreateSchema })
before this resource runs.

The handler is a singleton Lambda shared with the other bootstrap constructs
in the same stack.

#### Initializers <a name="Initializers" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.Initializer"></a>

```typescript
import { AuroraDatabaseCreateUser } from 'rds-aurora-bootstrapper'

new AuroraDatabaseCreateUser(scope: Construct, id: string, props: AuroraDatabaseCreateUserProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUser.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | - Parent construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUser.Initializer.parameter.id">id</a></code> | <code>string</code> | - Construct identifier. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUser.Initializer.parameter.props">props</a></code> | <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps">AuroraDatabaseCreateUserProps</a></code> | - Configuration for the database user. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

Parent construct.

---

##### `id`<sup>Required</sup> <a name="id" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.Initializer.parameter.id"></a>

- *Type:* string

Construct identifier.

---

##### `props`<sup>Required</sup> <a name="props" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.Initializer.parameter.props"></a>

- *Type:* <a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps">AuroraDatabaseCreateUserProps</a>

Configuration for the database user.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUser.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUser.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUser.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.isConstruct"></a>

```typescript
import { AuroraDatabaseCreateUser } from 'rds-aurora-bootstrapper'

AuroraDatabaseCreateUser.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUser.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |

---

##### `node`<sup>Required</sup> <a name="node" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUser.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---


## Structs <a name="Structs" id="Structs"></a>

### AuroraDatabaseCreateMigratorProps <a name="AuroraDatabaseCreateMigratorProps" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps"></a>

Properties for {@link AuroraDatabaseCreateMigrator}.

#### Initializer <a name="Initializer" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.Initializer"></a>

```typescript
import { AuroraDatabaseCreateMigratorProps } from 'rds-aurora-bootstrapper'

const auroraDatabaseCreateMigratorProps: AuroraDatabaseCreateMigratorProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.dbCluster">dbCluster</a></code> | <code>aws-cdk-lib.aws_rds.DatabaseCluster</code> | Aurora database cluster where the migrator role is created. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.dbMasterUserCredentials">dbMasterUserCredentials</a></code> | <code>aws-cdk-lib.aws_secretsmanager.Secret</code> | Secrets Manager secret holding the Aurora master user credentials. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.dbName">dbName</a></code> | <code>string</code> | Name of the PostgreSQL database targeted by the custom resource. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.migratorUserCredentials">migratorUserCredentials</a></code> | <code>aws-cdk-lib.aws_secretsmanager.Secret</code> | Secrets Manager secret holding the migrator user credentials. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.ownerUsername">ownerUsername</a></code> | <code>string</code> | Username of the existing owner role granted to the migrator and used as its session role. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.schemaName">schemaName</a></code> | <code>string</code> | Name of the PostgreSQL schema used as the migrator's `search_path`. |

---

##### `dbCluster`<sup>Required</sup> <a name="dbCluster" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.dbCluster"></a>

```typescript
public readonly dbCluster: DatabaseCluster;
```

- *Type:* aws-cdk-lib.aws_rds.DatabaseCluster

Aurora database cluster where the migrator role is created.

---

##### `dbMasterUserCredentials`<sup>Required</sup> <a name="dbMasterUserCredentials" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.dbMasterUserCredentials"></a>

```typescript
public readonly dbMasterUserCredentials: Secret;
```

- *Type:* aws-cdk-lib.aws_secretsmanager.Secret

Secrets Manager secret holding the Aurora master user credentials.

The `username` field is passed to the custom resource via a dynamic reference.

---

##### `dbName`<sup>Required</sup> <a name="dbName" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.dbName"></a>

```typescript
public readonly dbName: string;
```

- *Type:* string

Name of the PostgreSQL database targeted by the custom resource.

---

##### `migratorUserCredentials`<sup>Required</sup> <a name="migratorUserCredentials" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.migratorUserCredentials"></a>

```typescript
public readonly migratorUserCredentials: Secret;
```

- *Type:* aws-cdk-lib.aws_secretsmanager.Secret

Secrets Manager secret holding the migrator user credentials.

The handler reads `username` and `password` at runtime to create the role.

---

##### `ownerUsername`<sup>Required</sup> <a name="ownerUsername" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.ownerUsername"></a>

```typescript
public readonly ownerUsername: string;
```

- *Type:* string

Username of the existing owner role granted to the migrator and used as its session role.

Must match {@link SAFE_POSTGRESQL_IDENTIFIER_PATTERN}.

---

##### `schemaName`<sup>Required</sup> <a name="schemaName" id="rds-aurora-bootstrapper.AuroraDatabaseCreateMigratorProps.property.schemaName"></a>

```typescript
public readonly schemaName: string;
```

- *Type:* string

Name of the PostgreSQL schema used as the migrator's `search_path`.

Must match {@link SAFE_POSTGRESQL_IDENTIFIER_PATTERN}.

---

### AuroraDatabaseCreateOwnerProps <a name="AuroraDatabaseCreateOwnerProps" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps"></a>

Properties for {@link AuroraDatabaseCreateOwner}.

#### Initializer <a name="Initializer" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.Initializer"></a>

```typescript
import { AuroraDatabaseCreateOwnerProps } from 'rds-aurora-bootstrapper'

const auroraDatabaseCreateOwnerProps: AuroraDatabaseCreateOwnerProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.dbCluster">dbCluster</a></code> | <code>aws-cdk-lib.aws_rds.DatabaseCluster</code> | Aurora database cluster where the owner role is created. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.dbMasterUserCredentials">dbMasterUserCredentials</a></code> | <code>aws-cdk-lib.aws_secretsmanager.Secret</code> | Secrets Manager secret holding the Aurora master user credentials. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.dbName">dbName</a></code> | <code>string</code> | Name of the PostgreSQL database targeted by the custom resource. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.ownerUsername">ownerUsername</a></code> | <code>string</code> | Username of the owner role to create (`NOLOGIN`, `NOINHERIT`). |

---

##### `dbCluster`<sup>Required</sup> <a name="dbCluster" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.dbCluster"></a>

```typescript
public readonly dbCluster: DatabaseCluster;
```

- *Type:* aws-cdk-lib.aws_rds.DatabaseCluster

Aurora database cluster where the owner role is created.

---

##### `dbMasterUserCredentials`<sup>Required</sup> <a name="dbMasterUserCredentials" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.dbMasterUserCredentials"></a>

```typescript
public readonly dbMasterUserCredentials: Secret;
```

- *Type:* aws-cdk-lib.aws_secretsmanager.Secret

Secrets Manager secret holding the Aurora master user credentials.

The `username` field is passed to the custom resource via a dynamic reference.

---

##### `dbName`<sup>Required</sup> <a name="dbName" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.dbName"></a>

```typescript
public readonly dbName: string;
```

- *Type:* string

Name of the PostgreSQL database targeted by the custom resource.

---

##### `ownerUsername`<sup>Required</sup> <a name="ownerUsername" id="rds-aurora-bootstrapper.AuroraDatabaseCreateOwnerProps.property.ownerUsername"></a>

```typescript
public readonly ownerUsername: string;
```

- *Type:* string

Username of the owner role to create (`NOLOGIN`, `NOINHERIT`).

Must match {@link SAFE_POSTGRESQL_IDENTIFIER_PATTERN}.

---

### AuroraDatabaseCreateSchemaProps <a name="AuroraDatabaseCreateSchemaProps" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps"></a>

Properties for {@link AuroraDatabaseCreateSchema}.

#### Initializer <a name="Initializer" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.Initializer"></a>

```typescript
import { AuroraDatabaseCreateSchemaProps } from 'rds-aurora-bootstrapper'

const auroraDatabaseCreateSchemaProps: AuroraDatabaseCreateSchemaProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.dbCluster">dbCluster</a></code> | <code>aws-cdk-lib.aws_rds.DatabaseCluster</code> | Aurora database cluster where the schema is created. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.dbMasterUserCredentials">dbMasterUserCredentials</a></code> | <code>aws-cdk-lib.aws_secretsmanager.Secret</code> | Secrets Manager secret holding the Aurora master user credentials. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.dbName">dbName</a></code> | <code>string</code> | Name of the PostgreSQL database targeted by the custom resource. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.ownerUsername">ownerUsername</a></code> | <code>string</code> | Username of the existing owner role that will own the new schema. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.publicSchema">publicSchema</a></code> | <code><a href="#rds-aurora-bootstrapper.PublicSchema">PublicSchema</a></code> | Whether to leave or drop the PostgreSQL `public` schema after the target schema is created. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.schemaName">schemaName</a></code> | <code>string</code> | Name of the PostgreSQL schema to create. |

---

##### `dbCluster`<sup>Required</sup> <a name="dbCluster" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.dbCluster"></a>

```typescript
public readonly dbCluster: DatabaseCluster;
```

- *Type:* aws-cdk-lib.aws_rds.DatabaseCluster

Aurora database cluster where the schema is created.

---

##### `dbMasterUserCredentials`<sup>Required</sup> <a name="dbMasterUserCredentials" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.dbMasterUserCredentials"></a>

```typescript
public readonly dbMasterUserCredentials: Secret;
```

- *Type:* aws-cdk-lib.aws_secretsmanager.Secret

Secrets Manager secret holding the Aurora master user credentials.

The `username` field is passed to the custom resource via a dynamic reference.

---

##### `dbName`<sup>Required</sup> <a name="dbName" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.dbName"></a>

```typescript
public readonly dbName: string;
```

- *Type:* string

Name of the PostgreSQL database targeted by the custom resource.

---

##### `ownerUsername`<sup>Required</sup> <a name="ownerUsername" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.ownerUsername"></a>

```typescript
public readonly ownerUsername: string;
```

- *Type:* string

Username of the existing owner role that will own the new schema.

Must match {@link SAFE_POSTGRESQL_IDENTIFIER_PATTERN}.

---

##### `publicSchema`<sup>Required</sup> <a name="publicSchema" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.publicSchema"></a>

```typescript
public readonly publicSchema: PublicSchema;
```

- *Type:* <a href="#rds-aurora-bootstrapper.PublicSchema">PublicSchema</a>

Whether to leave or drop the PostgreSQL `public` schema after the target schema is created.

{@link PublicSchema.DROP} runs `DROP SCHEMA IF EXISTS public CASCADE`.

---

##### `schemaName`<sup>Required</sup> <a name="schemaName" id="rds-aurora-bootstrapper.AuroraDatabaseCreateSchemaProps.property.schemaName"></a>

```typescript
public readonly schemaName: string;
```

- *Type:* string

Name of the PostgreSQL schema to create.

Must match {@link SAFE_POSTGRESQL_IDENTIFIER_PATTERN}.

---

### AuroraDatabaseCreateUserProps <a name="AuroraDatabaseCreateUserProps" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps"></a>

Properties for {@link AuroraDatabaseCreateUser}.

#### Initializer <a name="Initializer" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.Initializer"></a>

```typescript
import { AuroraDatabaseCreateUserProps } from 'rds-aurora-bootstrapper'

const auroraDatabaseCreateUserProps: AuroraDatabaseCreateUserProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.dbCluster">dbCluster</a></code> | <code>aws-cdk-lib.aws_rds.DatabaseCluster</code> | Aurora database cluster where the user role is created. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.dbMasterUserCredentials">dbMasterUserCredentials</a></code> | <code>aws-cdk-lib.aws_secretsmanager.Secret</code> | Secrets Manager secret holding the Aurora master user credentials. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.dbName">dbName</a></code> | <code>string</code> | Name of the PostgreSQL database targeted by the custom resource. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.ownerUsername">ownerUsername</a></code> | <code>string</code> | Username of the existing owner role used for default privileges. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.schemaName">schemaName</a></code> | <code>string</code> | Name of the PostgreSQL schema that the new user is granted access to. |
| <code><a href="#rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.targetUserCredentials">targetUserCredentials</a></code> | <code>aws-cdk-lib.aws_secretsmanager.Secret</code> | Secrets Manager secret holding the target application user credentials. |

---

##### `dbCluster`<sup>Required</sup> <a name="dbCluster" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.dbCluster"></a>

```typescript
public readonly dbCluster: DatabaseCluster;
```

- *Type:* aws-cdk-lib.aws_rds.DatabaseCluster

Aurora database cluster where the user role is created.

---

##### `dbMasterUserCredentials`<sup>Required</sup> <a name="dbMasterUserCredentials" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.dbMasterUserCredentials"></a>

```typescript
public readonly dbMasterUserCredentials: Secret;
```

- *Type:* aws-cdk-lib.aws_secretsmanager.Secret

Secrets Manager secret holding the Aurora master user credentials.

The `username` field is passed to the custom resource via a dynamic reference.

---

##### `dbName`<sup>Required</sup> <a name="dbName" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.dbName"></a>

```typescript
public readonly dbName: string;
```

- *Type:* string

Name of the PostgreSQL database targeted by the custom resource.

---

##### `ownerUsername`<sup>Required</sup> <a name="ownerUsername" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.ownerUsername"></a>

```typescript
public readonly ownerUsername: string;
```

- *Type:* string

Username of the existing owner role used for default privileges.

Must match {@link SAFE_POSTGRESQL_IDENTIFIER_PATTERN}.

---

##### `schemaName`<sup>Required</sup> <a name="schemaName" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.schemaName"></a>

```typescript
public readonly schemaName: string;
```

- *Type:* string

Name of the PostgreSQL schema that the new user is granted access to.

Must match {@link SAFE_POSTGRESQL_IDENTIFIER_PATTERN}.

---

##### `targetUserCredentials`<sup>Required</sup> <a name="targetUserCredentials" id="rds-aurora-bootstrapper.AuroraDatabaseCreateUserProps.property.targetUserCredentials"></a>

```typescript
public readonly targetUserCredentials: Secret;
```

- *Type:* aws-cdk-lib.aws_secretsmanager.Secret

Secrets Manager secret holding the target application user credentials.

The handler reads `username` and `password` at runtime to create the role.

---



## Enums <a name="Enums" id="Enums"></a>

### PublicSchema <a name="PublicSchema" id="rds-aurora-bootstrapper.PublicSchema"></a>

What to do with the PostgreSQL `public` schema after the target schema is created.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#rds-aurora-bootstrapper.PublicSchema.KEEP">KEEP</a></code> | Leave the `public` schema in place. |
| <code><a href="#rds-aurora-bootstrapper.PublicSchema.DROP">DROP</a></code> | Drop the `public` schema with `CASCADE`. |

---

##### `KEEP` <a name="KEEP" id="rds-aurora-bootstrapper.PublicSchema.KEEP"></a>

Leave the `public` schema in place.

---


##### `DROP` <a name="DROP" id="rds-aurora-bootstrapper.PublicSchema.DROP"></a>

Drop the `public` schema with `CASCADE`.

---

