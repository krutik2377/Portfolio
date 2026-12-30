import React from 'react';
import styled from 'styled-components';
import { Meta, TextButton, TextLink } from '../shared/ui';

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

const Text = styled.p`
  margin: 8px 0;
  max-width: 64ch;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Links = styled.div`
  display: flex;
  gap: 24px;
  margin-top: 16px;
  font-size: 16px;
`;

const ProjectCards = ({ project, setOpenModal }) => (
  <Row>
    <Meta>{project.date}</Meta>
    <div>
      <h3>{project.title}</h3>
      <Text>{project.description}</Text>
      <Meta>{project.tags.join(', ')}</Meta>
      {(project.github || project.member || project.image) && (
        <Links>
          {project.github && (
            <TextLink href={project.github} target="_blank" rel="noreferrer">
              Code
            </TextLink>
          )}
          {(project.member || project.image) && (
            <TextButton type="button" onClick={() => setOpenModal({ state: true, project })}>
              Details
            </TextButton>
          )}
        </Links>
      )}
    </div>
  </Row>
);

export default ProjectCards;
