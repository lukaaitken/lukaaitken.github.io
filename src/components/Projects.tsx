import { ExternalLink } from 'lucide-react';

import { Section } from '@/components/Section';
import { projectsData } from '@/constants';

export const Projects = () => (
  <Section id='projects' title='Projects'>
    <div className='grid gap-6 sm:grid-cols-2'>
      {projectsData.map((p) => (
        <a
          key={p.title}
          href={p.projectLink}
          target='_blank'
          rel='noreferrer'
          className='group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary'
        >
          <img src={p.imgSrc} alt={p.title} className='aspect-video w-full object-cover' />
          <div className='p-4'>
            <div className='flex items-center justify-between'>
              <h3 className='font-semibold group-hover:text-primary'>{p.title}</h3>
              <ExternalLink className='size-4 text-muted-foreground' />
            </div>
            <ul className='mt-3 flex flex-wrap gap-2'>
              {p.tags.map((t) => (
                <li key={t} className='rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground'>{t}</li>
              ))}
            </ul>
          </div>
        </a>
      ))}
    </div>
  </Section>
);
