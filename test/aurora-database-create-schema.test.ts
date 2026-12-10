import { App, Stack } from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { Vpc } from 'aws-cdk-lib/aws-ec2';
import {
  AuroraPostgresEngineVersion,
  ClusterInstance,
  DatabaseCluster,
  DatabaseClusterEngine,
} from 'aws-cdk-lib/aws-rds';
import { Secret } from 'aws-cdk-lib/aws-secretsmanager';
import { AuroraDatabaseCreateSchema, PublicSchema } from '../src';
import { expectBootstrapFunction } from './expect-bootstrap-function';
import { PUBLIC_SCHEMA_DROP, PUBLIC_SCHEMA_KEEP } from '../src/settings/consts';

describe('AuroraDatabaseCreateSchema', () => {
  test('uses the same public schema values as the handler', () => {
    expect(PublicSchema.KEEP).toBe(PUBLIC_SCHEMA_KEEP);
    expect(PublicSchema.DROP).toBe(PUBLIC_SCHEMA_DROP);
  });

  test('matches snapshot', () => {
    const app = new App();
    const stack = new Stack(app, 'TestStack');

    const vpc = new Vpc(stack, 'Vpc', { maxAzs: 2 });
    const cluster = new DatabaseCluster(stack, 'Cluster', {
      engine: DatabaseClusterEngine.auroraPostgres({
        version: AuroraPostgresEngineVersion.VER_17_6,
      }),
      vpc,
      writer: ClusterInstance.provisioned('writer'),
    });
    const secret = new Secret(stack, 'MasterUserSecret');

    new AuroraDatabaseCreateSchema(stack, 'CreateSchema', {
      dbMasterUserCredentials: secret,
      dbCluster: cluster,
      dbName: 'appdb',
      ownerUsername: 'app_owner',
      schemaName: 'app_schema',
      publicSchema: PublicSchema.DROP,
    });

    const template = Template.fromStack(stack);
    expectBootstrapFunction(template);
    template.hasResourceProperties('AWS::CloudFormation::CustomResource', {
      ServiceTimeout: '60',
      Operation: 'CREATE_SCHEMA',
      OwnerUsername: 'app_owner',
      DatabaseName: 'appdb',
      SchemaName: 'app_schema',
      PublicSchema: 'DROP',
    });
    expect(template.toJSON()).toMatchSnapshot();
  });

  test('throws when ownerUsername is invalid', () => {
    const app = new App();
    const stack = new Stack(app, 'TestStack');

    const vpc = new Vpc(stack, 'Vpc', { maxAzs: 2 });
    const cluster = new DatabaseCluster(stack, 'Cluster', {
      engine: DatabaseClusterEngine.auroraPostgres({
        version: AuroraPostgresEngineVersion.VER_17_6,
      }),
      vpc,
      writer: ClusterInstance.provisioned('writer'),
    });
    const secret = new Secret(stack, 'MasterUserSecret');

    expect(() => new AuroraDatabaseCreateSchema(stack, 'CreateSchema', {
      dbMasterUserCredentials: secret,
      dbCluster: cluster,
      dbName: 'appdb',
      ownerUsername: 'invalid name',
      schemaName: 'app_schema',
      publicSchema: PublicSchema.KEEP,
    })).toThrow(/ownerUsername must match/);
  });

  test('throws when schemaName is invalid', () => {
    const app = new App();
    const stack = new Stack(app, 'TestStack');

    const vpc = new Vpc(stack, 'Vpc', { maxAzs: 2 });
    const cluster = new DatabaseCluster(stack, 'Cluster', {
      engine: DatabaseClusterEngine.auroraPostgres({
        version: AuroraPostgresEngineVersion.VER_17_6,
      }),
      vpc,
      writer: ClusterInstance.provisioned('writer'),
    });
    const secret = new Secret(stack, 'MasterUserSecret');

    expect(() => new AuroraDatabaseCreateSchema(stack, 'CreateSchema', {
      dbMasterUserCredentials: secret,
      dbCluster: cluster,
      dbName: 'appdb',
      ownerUsername: 'app_owner',
      schemaName: 'invalid;name',
      publicSchema: PublicSchema.KEEP,
    })).toThrow(/schemaName must match/);
  });
});
