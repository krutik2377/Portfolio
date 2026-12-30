import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { Bio } from '../../data/constants';
import { sectionDescriptions } from '../../styles/tokens';
import { Button, Section, TextLink } from '../shared/ui';

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  gap: 40px 64px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 16px;

  label {
    display: grid;
    gap: 8px;
    font-size: 14px;
    line-height: 24px;
    color: ${({ theme }) => theme.text_secondary};
  }

  .wide {
    grid-column: 1 / -1;
  }

  input,
  textarea {
    width: 100%;
    min-height: 48px;
    padding: 8px 16px;
    border: 1px solid var(--field);
    border-radius: 8px;
    background: transparent;
    font: inherit;
    font-size: 16px;
    line-height: 24px;
    color: ${({ theme }) => theme.text_primary};
  }

  textarea {
    min-height: 144px;
    resize: vertical;
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Details = styled.address`
  display: grid;
  align-content: start;
  gap: 16px;
  font-style: normal;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};

  a {
    justify-self: start;
    overflow-wrap: anywhere;
  }
`;

const Status = styled.p`
  margin-top: 16px;
  min-height: 24px;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_primary};
`;

// Web3Forms keys are public: this one can only deliver messages to my inbox.
const FORM_URL = 'https://api.web3forms.com/submit';
const FORM_KEY = '6d6c3db1-5476-4091-b971-c84260b48bc0';

const MESSAGES = {
  sent: 'Your message was sent',
  failed: `The message didn't send. Email me at ${Bio.email} instead.`,
};

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const form = useRef();

  const onSubmit = async (event) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form.current));
    setStatus('sending');
    try {
      const response = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...fields, access_key: FORM_KEY, from_name: 'Portfolio contact form' }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      form.current.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <Section id="contact" title="Contact" note={sectionDescriptions.contact}>
      <Layout>
        <Form ref={form} onSubmit={onSubmit}>
          <label htmlFor="name">
            Name
            <input id="name" name="name" autoComplete="name" required />
          </label>
          <label htmlFor="email">
            Email
            <input id="email" name="email" type="email" autoComplete="email" required />
          </label>
          <label htmlFor="subject" className="wide">
            Subject
            <input id="subject" name="subject" required />
          </label>
          <label htmlFor="message" className="wide">
            Message
            <textarea id="message" name="message" required />
          </label>
          {/* Hidden from people. Web3Forms rejects the message if a bot ticks it. */}
          <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
          <div className="wide">
            <Button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending' : 'Send message'}
            </Button>
            <Status role="status">{MESSAGES[status]}</Status>
          </div>
        </Form>
        <Details>
          <TextLink href={`mailto:${Bio.email}`}>{Bio.email}</TextLink>
          <TextLink href={`tel:${Bio.phone.replace(/[^\d+]/g, '')}`}>{Bio.phone}</TextLink>
          <TextLink href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn</TextLink>
          <TextLink href={Bio.github} target="_blank" rel="noreferrer">GitHub</TextLink>
          <span>Toronto, ON</span>
        </Details>
      </Layout>
    </Section>
  );
};

export default Contact;
