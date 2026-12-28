import React from 'react';
import styled from 'styled-components';
import ContributionHeatmap from './ContributionHeatmap';
import { useGitHubStats } from '../../hooks/useGitHubStats';
import { Bio } from '../../data/constants';
import { Meta, Section, Tab, Tabs, TextLink, linkStyle } from '../shared/ui';

const MIN_YEAR_TOTAL = 10;

const Lead = styled.p`
  margin-bottom: 24px;
  font-size: 18px;
  line-height: 28px;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.text_primary};
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 48px;
  margin: 40px 0 24px;

  h3 {
    margin-bottom: 12px;
    font-size: 15px;
    line-height: 24px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_primary};
  }

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Facts = styled.ul`
  list-style: none;
  font-size: 15px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};

  li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 8px 0;
    border-top: 1px solid var(--line);
    font-variant-numeric: tabular-nums;
  }

  a {
    ${linkStyle}
    overflow-wrap: anywhere;
  }
`;

const GitHubActivity = () => {
  const {
    loading,
    error,
    contributions,
    totalContributions,
    streaks,
    topRepos,
    languages,
    stats,
    availableYears,
    yearTotals,
    selectedYear,
    selectYear,
  } = useGitHubStats();

  const years = [...availableYears].reverse().filter((year) => yearTotals[year] >= MIN_YEAR_TOTAL);
  const period = selectedYear === 'last' ? 'in the last 12 months' : `in ${selectedYear}`;

  return (
    <Section id="github" title="GitHub" note={!error && stats.publicRepos ? `${stats.publicRepos} public repositories` : null}>
      {loading && <Meta>Loading activity</Meta>}
      {error && (
        <Meta>
          GitHub activity didn&apos;t load. <TextLink href={Bio.github}>See my profile</TextLink>
        </Meta>
      )}
      {!loading && !error && (
        <>
          <Lead>
            {totalContributions} contributions {period}, on {streaks.activeDays} days
          </Lead>
          <Tabs>
            {years.map((year) => (
              <Tab key={year} type="button" aria-pressed={year === selectedYear} onClick={() => selectYear(year)}>
                {year === 'last' ? 'Last 12 months' : year}
              </Tab>
            ))}
          </Tabs>
          <ContributionHeatmap contributions={contributions} />
          <Columns>
            {topRepos?.length > 0 && (
              <div>
                <h3>Repositories</h3>
                <Facts>
                  {topRepos.map((repo) => (
                    <li key={repo.id}>
                      <a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a>
                      <span>{repo.language}</span>
                    </li>
                  ))}
                </Facts>
              </div>
            )}
            <div>
              {languages?.length > 0 && (
                <>
                  <h3>Languages by repository</h3>
                  <Facts>
                    {languages.map((language) => (
                      <li key={language.name}>
                        <span>{language.name}</span>
                        <span>{language.count}</span>
                      </li>
                    ))}
                  </Facts>
                </>
              )}
            </div>
          </Columns>
          <TextLink href={Bio.github} target="_blank" rel="noreferrer">All repositories on GitHub</TextLink>
        </>
      )}
    </Section>
  );
};

export default GitHubActivity;
