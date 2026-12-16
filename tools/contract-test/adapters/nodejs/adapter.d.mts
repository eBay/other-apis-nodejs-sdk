// Types for the adapter's exported binding helpers, used by this repository's tests.
export interface ContractParameter {
  name: string;
  in: string;
  value: unknown;
}

export interface ContractCase {
  id: string;
  operationId: string;
  parameters: ContractParameter[];
  hasRequestBody: boolean;
  requestMediaType: string | null;
  body: unknown;
}

export function nodeMethodName(name: string): string;
export function parameterNames(fn: (...args: never[]) => unknown): string[];
export function findClient(sdk: object, surface: string, methodName: string): object;
export function restArguments(
  method: (...args: never[]) => unknown,
  testCase: ContractCase,
  requestOptions: new () => { addHeader(name: string, value: string): void }
): unknown[];
export function confineFetch(origin: string): void;
