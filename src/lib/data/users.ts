import type { User } from '@/lib/types'

export const mockUsers: User[] = [
  {
    id: 'user-admin',
    email: 'admin@lespecini.com',
    firstName: 'Admin',
    lastName: 'GRECCI',
    phone: '+51 913 844 708',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-customer',
    email: 'cliente@test.com',
    firstName: 'María',
    lastName: 'García',
    phone: '+51 987 654 321',
    role: 'customer',
    createdAt: '2025-01-15T10:00:00Z',
  },
  {
    id: 'user-002',
    email: 'ana.torres@gmail.com',
    firstName: 'Ana',
    lastName: 'Torres',
    phone: '+51 976 543 210',
    role: 'customer',
    createdAt: '2025-01-22T14:30:00Z',
  },
  {
    id: 'user-003',
    email: 'lucia.mendez@gmail.com',
    firstName: 'Lucía',
    lastName: 'Méndez',
    phone: '+51 965 432 109',
    role: 'customer',
    createdAt: '2025-02-05T09:15:00Z',
  },
]

export const mockCredentials: Record<string, string> = {
  'admin@lespecini.com': 'Admin2024!',
  'cliente@test.com': 'Cliente2024!',
}

export function findUserByEmail(email: string): User | undefined {
  return mockUsers.find(u => u.email === email)
}
