import { Match, Template } from 'aws-cdk-lib/assertions';

/**
 * Asserts the shared bootstrap Lambda and its RDS Data API permissions.
 *
 * @param template - Synthesized stack template.
 */
export const expectBootstrapFunction = (template: Template): void => {
  template.hasResourceProperties('AWS::Lambda::Function', {
    Handler: 'index.handler',
    Runtime: 'nodejs24.x',
    Timeout: 60,
    Architectures: ['arm64'],
    LoggingConfig: {
      ApplicationLogLevel: 'INFO',
      LogFormat: 'JSON',
      SystemLogLevel: 'INFO',
    },
  });
  template.hasResourceProperties('AWS::IAM::Policy', {
    PolicyDocument: {
      Statement: Match.arrayWith([
        Match.objectLike({
          Action: [
            'rds-data:ExecuteStatement',
            'rds-data:BeginTransaction',
            'rds-data:CommitTransaction',
            'rds-data:RollbackTransaction',
          ],
          Effect: 'Allow',
        }),
      ]),
    },
  });
};
