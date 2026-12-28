import React, { useState } from 'react';
import styled from 'styled-components';
import { Meta, TextButton } from '../shared/ui';

const SHOWN = 6;

const Row = styled.article`
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr);
  gap: 8px 32px;

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Role = styled.h3`
  font-size: 18px;
  line-height: 24px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;

const Bullets = styled.ul`
  margin: 16px 0;
  padding-left: 16px;
  max-width: 68ch;
  font-size: 15px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};

  li + li {
    margin-top: 8px;
  }
`;

const ExperienceCard = ({ experience }) => {
  const [open, setOpen] = useState(false);
  const bullets = experience.desc
    .split('•')
    .map((line) => line.trim())
    .filter(Boolean);
  const hidden = bullets.length - SHOWN;
  const [company, place] = experience.company.split(' — ');

  return (
    <Row>
      <Meta>{experience.date}</Meta>
      <div>
        <Role>{experience.role}</Role>
        <Meta>
          {company}
          {place && `, ${place}`}
        </Meta>
        <Bullets>
          {(open ? bullets : bullets.slice(0, SHOWN)).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </Bullets>
        {hidden > 0 && (
          <TextButton type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Show less' : `Show ${hidden} more`}
          </TextButton>
        )}
      </div>
    </Row>
  );
};

export default ExperienceCard;
