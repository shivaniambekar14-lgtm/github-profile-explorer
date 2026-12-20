import {
  Building2,
  Calendar,
  ExternalLink,
  Link as LinkIcon,
  MapPin,
} from 'lucide-react';
import { formatJoinDate, sanitizeExternalUrl } from '../utils/formatters.js';

function ProfileCard({ profile }) {
  const displayName = profile.name || profile.login;
  const joinedDate = formatJoinDate(profile.created_at);
  const websiteUrl = sanitizeExternalUrl(profile.blog);
  const websiteLabel = profile.blog
    ? profile.blog.replace(/^https?:\/\//i, '').replace(/\/$/, '')
    : null;
  const profileUrl = sanitizeExternalUrl(profile.html_url);

  return (
    <article className="panel profile-card" aria-label="Developer profile">
      <div className="profile-avatar-wrap">
        <img
          src={profile.avatar_url}
          alt={`${displayName}'s GitHub avatar`}
          className="profile-avatar"
          loading="eager"
        />
        {profile.type && (
          <span className="profile-type-badge">{profile.type}</span>
        )}
      </div>

      <div className="profile-info">
        <div className="profile-name-row">
          <h2 className="profile-name">{displayName}</h2>
          <span className="profile-username">@{profile.login}</span>
        </div>

        {profile.bio && <p className="profile-bio">{profile.bio}</p>}

        <div className="profile-meta-grid">
          {profile.company && (
            <span className="profile-meta-item">
              <Building2 size={15} aria-hidden="true" />
              <span>{profile.company}</span>
            </span>
          )}

          {profile.location && (
            <span className="profile-meta-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          )}

          {websiteUrl && websiteLabel && (
            <span className="profile-meta-item">
              <LinkIcon size={15} aria-hidden="true" />
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-meta-link"
              >
                {websiteLabel}
              </a>
            </span>
          )}

          {joinedDate && (
            <span className="profile-meta-item">
              <Calendar size={15} aria-hidden="true" />
              <span>Joined {joinedDate}</span>
            </span>
          )}
        </div>
      </div>

      <div className="profile-actions">
        {profileUrl && (
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View on GitHub
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        )}
        <a href="#repositories" className="btn-secondary">
          Browse Repos
        </a>
      </div>
    </article>
  );
}

export default ProfileCard;

