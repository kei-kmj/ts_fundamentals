// Before execution, TypeScript is transpiled into JavaScript.
// What actually runs is plain JavaScript; TypeScript exists only during development.
// Both TypeScript and JavaScript rely on ES6 modules for organizing code.
// TypeScript requires a compilation step, which can be integrated into build processes.

// --- Array<T>: a generic type ---
const numbers: Array<number> = [1, 2, 3, 4, 5];
const moreNumbers: number[] = [300, 400];

// Using `any` tells TypeScript to stop checking the type.

// --- interface: defines the structure of an object ---
interface Product {
  name: string;
  price: number;
  inStock: boolean;
}
const product: Product = {
  name: "Notebook",
  price: 1200,
  inStock: true,
};

// --- Narrowing ---
// Moving from a less precise type (any / unknown) to a more precise one
// (string, number, or a custom type).

function narrowToNumber(value: unknown): number {
  if (typeof value !== "number") {
    throw new Error("Value is not a number");
  }
  return value;
}

function findById(id: number): Item | null {
  // ... lookup logic ...
  return null;
}

interface Item {
  id: number;
  label?: string;
}

function getItem(rawId: unknown) {
  const id = narrowToNumber(rawId);
  const item = findById(id);
  if (item !== null) {
    // ?: optional chaining, ??: nullish coalescing
    console.log(`Item ${item.id}: ${item.label?.trim() ?? "no label"}`);
    return { success: true, item };
  } else {
    return { success: false, message: "Item not found" };
  }
}

// --- null and strict null checking ---
// `null` is a primitive representing the intentional absence of any object value.
// With strictNullChecks enabled (recommended), variables must explicitly include
// null or undefined in their type if they may hold an empty value.
// The ? and ?? operators together help prevent runtime errors from unexpected nulls.

// --- function type ---
type LogCallback = (item: Item) => void;
const logItem: LogCallback = (item) => {
  console.log(`Item ID: ${item.id}`);
};
const items: Item[] = [{ id: 1 }, { id: 2 }];
items.forEach((item) => logItem(item));

// --- Utility types ---
// Built-in types that transform existing types into modified versions.

interface User {
  id: number;
  name: string;
  email: string;
}

// Pick: select a subset of properties
type UserPreview = Pick<User, "id" | "name">;
const userPreview: UserPreview = { id: 1, name: "Alice" };

// Record: a set of keys mapped to a uniform value type
type ScoresByUser = Record<number, number>;
const scoresByUser: ScoresByUser = { 1: 95, 2: 88 };

// Partial: all properties become optional
type PartialUser = Partial<User>;
const partialUser: PartialUser = { id: 1 };

// Readonly: all properties become immutable after creation
type ReadonlyUser = Readonly<User>;
const readonlyUser: ReadonlyUser = { id: 1, name: "Alice", email: "alice@example.com" };

// --- Union types ---
type SuccessResponse = {
  success: true;
  data: User;
};
type ErrorResponse = {
  success: false;
  error: string;
};
function fetchUser(id: number): SuccessResponse | ErrorResponse {
  const user = findById(id) as unknown as User | null;
  if (user) {
    return { success: true, data: user };
  } else {
    return { success: false, error: "User not found" };
  }
}

// --- Intersection types ---
// Symbolized by `&`; composes complex types from simpler ones.
type WithId = {
  id: number;
};
type Named = {
  name: string;
};
type NamedEntity = WithId & Named;
const entity: NamedEntity = {
  id: 1,
  name: "Sample",
};