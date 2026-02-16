import './App.css';
import { UserCard } from './UserCard';
import { SkillList } from './SkillList';
import type { Skill, User } from './types';

const SAMPLE_USER: User = {
  name: 'Alice Example',
  email: 'alice@example.com',
  age: 28,
};

const SAMPLE_SKILLS: Skill[] = [
  { id: 1, name: 'React', level: 'Intermediate' },
  { id: 2, name: 'TypeScript', level: 'Expert' },
  { id: 3, name: 'CSS', level: 'Beginner' },
];

function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <UserCard user={SAMPLE_USER} isActive>
        <p>Bio: Frontend developer who loves TypeScript & React.</p>
      </UserCard>

      <section style={{ width: '320px' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>Skills</h3>
        <SkillList skills={SAMPLE_SKILLS} />
      </section>
    </main>
  );
}

export default App;
