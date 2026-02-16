import type { ReactNode } from 'react';
import type { User } from './types';

// Ch. 6, pp. 98–99: Type-checking props (including optional props)
interface UserCardProps {
  user: User;
  isActive?: boolean; // optional prop with default
  children: ReactNode; // any renderable content
}

export const UserCard = ({ user, isActive = true, children }: UserCardProps) => {
  return (
    <div
      style={{
        opacity: isActive ? 1 : 0.5,
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '1rem',
        maxWidth: '320px',
        marginBottom: '1rem',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)',
      }}
    >
      <h2 style={{ margin: '0 0 0.5rem 0' }}>{user.name}</h2>
      <p style={{ margin: 0 }}>
        {user.email} | Age: {user.age}
      </p>
      <div style={{ marginTop: '0.75rem' }}>{children}</div>
    </div>
  );
};


