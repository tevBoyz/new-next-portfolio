
// FIX: The GenericIcon component was moved to a .tsx file (components/icons/TechIcons.tsx) 
// to resolve JSX parsing errors that occur when JSX is used in a .ts file.
import { Skill } from '../types';
import { ReactIcon, TypeScriptIcon, NodeJsIcon, TailwindIcon, GraphQLIcon, NextJsIcon, GenericIcon } from '../components/icons/TechIcons';

export const skillsData: Skill[] = [
  { name: 'React', Icon: ReactIcon },
  { name: 'TypeScript', Icon: TypeScriptIcon },
  { name: 'JavaScript', Icon: GenericIcon },
  { name: 'Next.js', Icon: NextJsIcon },
  { name: 'Node.js', Icon: NodeJsIcon },
  { name: 'Tailwind CSS', Icon: TailwindIcon },
  { name: 'GraphQL', Icon: GraphQLIcon },
  { name: 'REST APIs', Icon: GenericIcon },
  { name: 'Git & GitHub', Icon: GenericIcon },
  { name: 'Docker', Icon: GenericIcon },
  { name: 'Figma', Icon: GenericIcon },
  { name: 'Gemini API', Icon: GenericIcon },
];
