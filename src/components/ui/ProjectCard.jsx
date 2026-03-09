function ExternalLink({ href, children }) {
  return (
    <a href={href} target='_blank' rel='noopener noreferrer' className='btn btn-ghost'>
      {children}
    </a>
  );
}

function MediaPreview({ media, title }) {
  if (!media) {
    return null;
  }

  if (media.type === 'video' && media.src) {
    return (
      <div className='project-media'>
        <video controls preload='metadata' className='project-media-video'>
          <source src={media.src} type='video/mp4' />
          Your browser does not support the video tag.
        </video>
      </div>
    );
  }

  if (media.type === 'image' && media.src) {
    return (
      <div className='project-media'>
        <img src={media.src} alt={`${title} preview`} loading='lazy' className='project-media-image' />
      </div>
    );
  }

  if (media.type === 'gallery' && Array.isArray(media.images) && media.images.length > 0) {
    return (
      <div className='project-media project-media-gallery'>
        <img src={media.images[0]} alt={`${title} gallery preview`} loading='lazy' className='project-media-image' />
        <span className='gallery-count'>+{media.images.length - 1} more visuals</span>
      </div>
    );
  }

  return null;
}

function hasMediaContent(media) {
  if (!media) {
    return false;
  }

  if (media.type === 'video' && media.src) {
    return true;
  }

  if (media.type === 'image' && media.src) {
    return true;
  }

  if (media.type === 'gallery' && Array.isArray(media.images) && media.images.length > 0) {
    return true;
  }

  return false;
}

export default function ProjectCard({ project }) {
  const links = project.links || {};
  const hasMedia = hasMediaContent(project.media);
  const hasActions = Boolean(links.liveDemo || links.report || links.repository);

  return (
    <article className={hasMedia ? 'project-card' : 'project-card project-card-no-media'}>
      {hasMedia ? <MediaPreview media={project.media} title={project.title} /> : null}

      <div className='project-head'>
        <div className='project-labels'>
          <span className='project-category'>{project.category}</span>
          {project.status ? <span className='project-status'>{project.status}</span> : null}
        </div>
        <h3>{project.title}</h3>
      </div>

      <p className='project-summary'>{project.summary}</p>
      <p className='project-impact'>{project.impact}</p>

      <div className='project-stack'>
        {project.stack.map((item) => (
          <span key={item} className='pill'>
            {item}
          </span>
        ))}
      </div>

      {hasActions ? (
        <div className='project-actions'>
          {links.liveDemo ? <ExternalLink href={links.liveDemo}>Live Demo</ExternalLink> : null}
          {links.report ? <ExternalLink href={links.report}>Report</ExternalLink> : null}
          {links.repository ? <ExternalLink href={links.repository}>Repository</ExternalLink> : null}
        </div>
      ) : null}
    </article>
  );
}
