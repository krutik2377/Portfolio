import React from 'react';
import styled from 'styled-components';
import { Bio } from '../../data/constants';
import { TextButton, TextLink } from '../shared/ui';

const Bar = styled.footer`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px 32px;
  max-width: 1112px;
  margin: 0 auto;
  padding: 32px 0 48px;
  border-top: 1px solid var(--line);
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};

  div {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
  }

  @media (max-width: 1160px) {
    margin: 0 24px;
  }
`;

const Footer = () => (
  <Bar>
    <span>
      {Bio.name}, {new Date().getFullYear()}
    </span>
    <div>
      <TextLink href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn</TextLink>
      <TextLink href={Bio.github} target="_blank" rel="noreferrer">GitHub</TextLink>
      <TextLink href={`mailto:${Bio.email}`}>Email</TextLink>
      <TextButton type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Back to top
      </TextButton>
    </div>
  </Bar>
);

export default Footer;
