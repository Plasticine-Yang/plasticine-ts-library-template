export interface ExampleOptions {
  readonly name: string;
}

export function greet(options: ExampleOptions): string {
  return `Hello, ${options.name}!`;
}
