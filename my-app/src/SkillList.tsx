import type { Skill, SkillLevel } from './types';

interface SkillListProps {
  skills: Skill[]; // array type (Ch. 6, p. 93)
}

const badgeColorForLevel = (level: SkillLevel): string => {
  switch (level) {
    case 'Beginner':
      return '#9ca3af'; // gray
    case 'Intermediate':
      return '#2563eb'; // blue
    case 'Expert':
      return '#16a34a'; // green
  }
};

export const SkillList = ({ skills }: SkillListProps) => {
  return (
    <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0 }}>
      {skills.map((skill) => (
        <li
          key={skill.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.35rem',
          }}
        >
          <span>{skill.name}</span>
          {/* Use SkillLevel union type to drive conditional styling */}
          <span
            style={{
              padding: '0.1rem 0.5rem',
              borderRadius: '999px',
              fontSize: '0.8rem',
              color: 'white',
              backgroundColor: badgeColorForLevel(skill.level),
            }}
          >
            {skill.level}
          </span>
        </li>
      ))}
    </ul>
  );
};


