import React from 'react';
import ExperienceCard from '../Cards/ExperienceCard';
import { experiences } from '../../data/constants';
import { sectionDescriptions } from '../../styles/tokens';
import { Rows, Section } from '../shared/ui';

const Experience = () => (
  <Section id="experience" title="Experience" note={sectionDescriptions.experience}>
    <Rows>
      {experiences.map((experience) => (
        <li key={experience.id}>
          <ExperienceCard experience={experience} />
        </li>
      ))}
    </Rows>
  </Section>
);

export default Experience;
