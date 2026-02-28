import ProjectRepository from '@/components/public/project-repository';

export const metadata = {
  title: 'Project Repository | University of Computer Studies, Pyay',
  description: 'Discover past projects from students at University of Computer Studies, Pyay. Browse by year, semester, tech stack, and more.',
};

export default function Home() {
  return <ProjectRepository />;
}
