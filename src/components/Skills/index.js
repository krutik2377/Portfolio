import React from 'react';
import styled from 'styled-components';
import { skills } from '../../data/constants';
import { Section } from '../shared/ui';

const List = styled.dl`
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr);
  gap: 16px 32px;
  font-size: 15px;
  line-height: 24px;

  dt {
    color: ${({ theme }) => theme.text_secondary};
  }

  dd {
    color: ${({ theme }) => theme.text_primary};
  }

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;

    dd {
      margin-bottom: 16px;
    }
  }
`;

const Skills = () => (
  <Section id="skills" title="Skills">
    <List>
      {skills.map((group) => (
        <React.Fragment key={group.title}>
          <dt>{group.title}</dt>
          <dd>{group.skills.join(', ')}</dd>
        </React.Fragment>
      ))}
    </List>
  </Section>
);

export default Skills;
