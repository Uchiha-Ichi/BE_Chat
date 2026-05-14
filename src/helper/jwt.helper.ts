import * as express from 'express';
import * as jsonwebtoken from 'jsonwebtoken';
import { Result } from 'src/common/results/result';
 
export function getJwtPayload({ id, email, name }) {
  return {
    id,
    email,
    name,
  };
}

export function generateJwtToken(tokenPayload) {
  return jsonwebtoken.sign(tokenPayload, process.env.JWT_SECRET, {
    expiresIn: '365 days',
  });
}

export function verifyJwtToken(token: string): [boolean, any] {
  return [
    decodeJwtToken(token).isSuccess,
    decodeJwtToken(token).isSuccess ? decodeJwtToken(token).value : null,
  ];
}

export function decodeJwtToken(token: string) {
  try {
    return Result.ok(jsonwebtoken.verify(token, process.env.JWT_SECRET));
  } catch (error) {
    return Result.fail({
      statusCode: 400,
      message: 'Invalid jwt token',
    });
  }
}

export function getTokenFromRequestHeader(request: express.Request): string {
  if (request.headers.authorization) {
    const [_, token] = request.headers.authorization.split(' ');

    const [isValid] = verifyJwtToken(token);
    if (isValid) {
      //@ts-ignore
      return token;
    }
  }
}

export function getSchemaFromRequestHeader(request: express.Request): string {
  if (request.headers.authorization) {
    const [_, token] = request.headers.authorization.split(' ');

    const [isValid, user] = verifyJwtToken(token);

    if (isValid) {
      //@ts-ignore
      return user.schema;
    }
  }
}

export function getSchemaFromUrl(request: express.Request): string {
  const domains = request.subdomains;
  let schema = ['development', 'staging'].includes(process.env.NODE_ENV)
    ? 'public'
    : domains[0];
  if (schema) return schema;
  return 'public';
}
