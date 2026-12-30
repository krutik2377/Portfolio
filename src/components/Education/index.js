import React from 'react';
import styled from 'styled-components';
import { education } from '../../data/constants';
import { Meta, Rows, Section } from '../shared/ui';

const Row = styled.article`
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr);
  gap: 8px 32px;

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
  }

  h3 {
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_primary};
  }
`;

const Education = () => (
  <Section id="education" title="Education">
    <Rows>
      {education.map((item) => (
        <li key={item.id}>
          <Row>
            <Meta>{item.date}</Meta>
            <div>
              <h3>{item.degree}</h3>
              <Meta>{item.school}</Meta>
            </div>
          </Row>
        </li>
      ))}
    </Rows>
  </Section>
);

export default Education;
