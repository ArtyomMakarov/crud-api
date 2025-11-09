import { v4 as uuidv4, validate as uuidValidate } from 'uuid';

export interface User {
  id: string;
  username: string;
  age: number;
  hobbies: string[];
}

let users: User[] = [
  {
    id: uuidv4(),
    username: 'Alice',
    age: 25,
    hobbies: ['reading', 'swimming', 'photography'],
  },
  {
    id: uuidv4(),
    username: 'Bob',
    age: 30,
    hobbies: ['gaming', 'coding'],
  },
  {
    id: uuidv4(),
    username: 'Charlie',
    age: 22,
    hobbies: ['music', 'dancing', 'traveling'],
  },
  {
    id: uuidv4(),
    username: 'Diana',
    age: 28,
    hobbies: ['yoga', 'cooking', 'hiking'],
  },
  {
    id: uuidv4(),
    username: 'Eve',
    age: 26,
    hobbies: ['painting', 'drawing'],
  },
  {
    id: uuidv4(),
    username: 'Frank',
    age: 35,
    hobbies: ['cycling', 'running', 'fitness'],
  },
  {
    id: uuidv4(),
    username: 'Grace',
    age: 24,
    hobbies: ['writing', 'blogging'],
  },
  {
    id: uuidv4(),
    username: 'Henry',
    age: 32,
    hobbies: ['chess', 'puzzles', 'reading'],
  },
  {
    id: uuidv4(),
    username: 'Ivy',
    age: 27,
    hobbies: ['gardening', 'knitting'],
  },
  {
    id: uuidv4(),
    username: 'Jack',
    age: 29,
    hobbies: ['movies', 'music', 'concerts'],
  },
];

export async function getUsers(): Promise<User[]> {
  return Promise.resolve(users);
}

export async function getUserById(id: string): Promise<User | undefined> {
  return Promise.resolve(users.find((user) => user.id === id));
}

export async function createUser(userData: Omit<User, 'id'>): Promise<User> {
  const newUser: User = {
    id: uuidv4(),
    ...userData,
  };
  users.push(newUser);
  return Promise.resolve(newUser);
}

export async function updateUser(
  id: string,
  userData: Partial<Omit<User, 'id'>>
): Promise<User | undefined> {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return Promise.resolve(undefined);
  }
  users[userIndex] = { ...users[userIndex], ...userData };
  return Promise.resolve(users[userIndex]);
}

export async function deleteUser(id: string): Promise<boolean> {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return Promise.resolve(false);
  }
  users.splice(userIndex, 1);
  return Promise.resolve(true);
}

export function isValidUUID(id: string): boolean {
  return uuidValidate(id);
}
