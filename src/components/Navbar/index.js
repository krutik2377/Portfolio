import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu';
import { Bio, navSections } from '../../data/constants';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { glass } from '../shared/ui';
import { inkReveal } from '../../utils/inkReveal';

const ids = navSections.map((section) => section.id);

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  --glass-tint: var(--glass-bar);
  ${glass}
  border-bottom: 1px solid var(--line);
`;

const Inner = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
  max-width: 1160px;
  height: 64px;
  margin: 0 auto;
  padding: 0 24px;
`;

const Name = styled(Link)`
  margin-right: auto;
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
`;

const Links = styled.nav`
  display: flex;
  gap: 24px;

  a {
    font-size: 14px;
    line-height: 24px;
    white-space: nowrap;
    text-decoration: none;
    color: ${({ theme }) => theme.text_secondary};
    transition: color 150ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  a:hover,
  a[aria-current='true'] {
    color: ${({ theme }) => theme.text_primary};
  }

  @media (max-width: 1100px) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    padding: 8px 24px 16px;
    background: ${({ theme }) => theme.bg};
    border-bottom: 1px solid var(--line);

    a {
      padding: 16px 0;
      font-size: 16px;
    }
  }
`;

const IconButton = styled.button`
  display: ${({ $menu }) => ($menu ? 'none' : 'inline-flex')};
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin: 0 -16px;
  border: 0;
  background: none;
  cursor: pointer;
  color: ${({ theme }) => theme.text_secondary};

  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }

  svg {
    width: 16px;
    height: 16px;
    stroke-width: 1.5;
  }

  @media (max-width: 1100px) {
    display: inline-flex;
  }
`;

const Navbar = ({ darkMode, setDarkMode }) => {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(ids);

  const switchTheme = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const origin = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    inkReveal(origin, () => setDarkMode(!darkMode));
  };

  return (
    <Bar>
      <Inner>
        <Name to="/" onClick={() => setOpen(false)}>{Bio.name}</Name>
        <Links aria-label="Main navigation" $open={open}>
          {navSections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} data-curtain={label} aria-current={active === id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </Links>
        <IconButton type="button" aria-label="Toggle theme" onClick={switchTheme}>
          {darkMode ? <LuSun /> : <LuMoon />}
        </IconButton>
        <IconButton
          $menu
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <LuX /> : <LuMenu />}
        </IconButton>
      </Inner>
    </Bar>
  );
};

export default Navbar;
