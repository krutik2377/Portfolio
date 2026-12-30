import React from 'react';
import styled from 'styled-components';
import { publications } from '../../data/constants';
import { Meta, Rows, Section, linkStyle } from '../shared/ui';

const Title = styled.a`
  ${linkStyle}
  font-size: 16px;
  line-height: 24px;
`;

const Text = styled.p`
  margin: 8px 0;
  max-width: 64ch;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};
`;

const newestFirst = [...publications].sort((a, b) => b.date.localeCompare(a.date));

const Publications = () => (
  <Section id="publications" title="Writing">
    <Rows>
      {newestFirst.map((item) => (
        <li key={item.id}>
          <Title href={item.url} target="_blank" rel="noreferrer">
            {item.title}
          </Title>
          <Text>{item.desc}</Text>
          <Meta>
            {item.platform}, {item.date}
          </Meta>
        </li>
      ))}
    </Rows>
  </Section>
);

export default Publications;
