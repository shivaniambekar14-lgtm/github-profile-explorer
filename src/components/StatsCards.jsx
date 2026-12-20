import { BookMarked, Star, UserPlus, Users } from 'lucide-react';
import { formatCompactNumber, formatNumber } from '../utils/formatters.js';

function StatsCards({ profile, repos }) {
  const totalStars = repos.reduce(
    (sum, repo) => sum + (typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0),
    0
  );

  const isPartialRepoSet = profile.public_repos > repos.length;

  const stats = [
    {
      label: 'Public Repositories',
      value: formatCompactNumber(profile.public_repos),
      title: formatNumber(profile.public_repos),
      hint: 'Total public repos on GitHub',
      icon: BookMarked,
      tone: '',
    },
    {
      label: 'Followers',
      value: formatCompactNumber(profile.followers),
      title: formatNumber(profile.followers),
      hint: 'Developers following this account',
      icon: Users,
      tone: 'violet',
    },
    {
      label: 'Following',
      value: formatCompactNumber(profile.following),
      title: formatNumber(profile.following),
      hint: 'Accounts this developer follows',
      icon: UserPlus,
      tone: 'green',
    },
    {
      label: 'Repository Stars',
      value: formatCompactNumber(totalStars),
      title: formatNumber(totalStars),
      hint: isPartialRepoSet
        ? `Across latest ${repos.length} loaded repos`
        : `Across all ${repos.length} public repos`,
      icon: Star,
      tone: 'amber',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Developer statistics">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="stat-card" title={stat.title}>
            <div className="stat-header">
              <span className="stat-label">{stat.label}</span>
              <span className={`stat-icon ${stat.tone}`} aria-hidden="true">
                <Icon size={16} />
              </span>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-hint">{stat.hint}</div>
          </div>
        );
      })}
    </section>
  );
}

export default StatsCards;

