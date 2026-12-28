import React, { useState } from 'react';
import ProjectCard from '../Cards/ProjectCards';
import { projects } from '../../data/constants';
import { sectionDescriptions } from '../../styles/tokens';
import { Rows, Section, Tab, Tabs } from '../shared/ui';

const isAI = (project) => project.category === 'Artificial Intelligence';

const FILTERS = [
  { label: 'Featured', match: (p) => p.featured },
  { label: 'AI and ML', match: isAI },
  { label: 'Systems and web', match: (p) => !p.archive && !isAI(p) },
  { label: 'Archive', match: (p) => p.archive },
];

const Projects = ({ setOpenModal }) => {
  const [active, setActive] = useState(0);

  return (
    <Section id="projects" title="Projects" note={sectionDescriptions.projects}>
      <Tabs>
        {FILTERS.map(({ label }, i) => (
          <Tab key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {label}
          </Tab>
        ))}
      </Tabs>
      <Rows>
        {projects.filter(FILTERS[active].match).map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} setOpenModal={setOpenModal} />
          </li>
        ))}
      </Rows>
    </Section>
  );
};

export default Projects;
