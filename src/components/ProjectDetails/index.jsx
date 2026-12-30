import { Modal } from '@mui/material';
import React from 'react';
import styled from 'styled-components';
import { LuX } from 'react-icons/lu';
import { Meta, QuietButton, TextLink } from '../shared/ui';

const Container = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 40px 16px;
  z-index: 2000;
`;

const Wrapper = styled.div`
  max-width: 720px;
  width: 100%;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  padding: 24px;
  position: relative;
  border: 1px solid var(--line);
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 44px;
  height: 44px;
  background: none;
  border: none;
  border-radius: 8px;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: var(--line);
  }
`;

const Image = styled.img`
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 24px;
`;

const Title = styled.h2`
  padding-right: 48px;
  font-size: 24px;
  line-height: 32px;
  font-weight: 500;
`;

const Text = styled.p`
  margin: 16px 0;
  max-width: 64ch;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Team = styled.div`
  margin: 24px 0;
  font-size: 16px;
  line-height: 24px;

  h3 {
    margin-bottom: 8px;
    font-size: 16px;
    font-weight: 500;
  }

  li {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    padding: 8px 0;
    border-top: 1px solid var(--line);
  }

  li span {
    margin-right: auto;
  }
`;

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const project = openModal?.project;
  if (!project) return null;
  const close = () => setOpenModal({ state: false, project: null });

  return (
    <Modal open onClose={close}>
      <Container onClick={close}>
        <Wrapper
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          onClick={(event) => event.stopPropagation()}
        >
          <CloseBtn type="button" aria-label="Close" onClick={close}>
            <LuX />
          </CloseBtn>
          {project.image && <Image src={project.image} alt="" />}
          <Title id="project-title">{project.title}</Title>
          <Meta>{project.date}</Meta>
          <Text>{project.description}</Text>
          <Meta>{project.tags.join(', ')}</Meta>
          {project.member && (
            <Team>
              <h3>Built with</h3>
              <ul>
                {project.member.map((member) => (
                  <li key={member.name}>
                    <span>{member.name}</span>
                    <TextLink href={member.github} target="_blank" rel="noreferrer">GitHub</TextLink>
                    <TextLink href={member.linkedin} target="_blank" rel="noreferrer">LinkedIn</TextLink>
                  </li>
                ))}
              </ul>
            </Team>
          )}
          {project.github && (
            <QuietButton as="a" href={project.github} target="_blank" rel="noreferrer" style={{ marginTop: 24 }}>
              View code
            </QuietButton>
          )}
        </Wrapper>
      </Container>
    </Modal>
  );
};

export default ProjectDetails;
