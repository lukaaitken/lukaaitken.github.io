import { Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Section } from '@/components/Section';
import { education, experience, profile } from '@/constants';
import type { ExperienceType } from '@/types';

const Timeline = ({ title, items }: { title: string; items: ExperienceType[] }) => (
  <div>
    <h3 className='mb-4 text-xl font-semibold'>{title}</h3>
    <ol className='space-y-6 border-l border-border pl-6'>
      {items.map((i) => (
        <li key={i.title + i.year} className='relative'>
          <span className='absolute -left-[31px] top-1.5 size-2.5 rounded-full bg-primary' />
          <p className='text-sm text-primary'>{i.year}</p>
          <p className='font-medium'>{i.title}</p>
          <p className='text-sm text-muted-foreground'>{i.institute}</p>
          <p className='mt-1 text-sm text-muted-foreground'>{i.desc}</p>
        </li>
      ))}
    </ol>
  </div>
);

export const Resume = () => (
  <Section id='resume' title='Resume'>
    <div className='grid gap-10 md:grid-cols-2'>
      <Timeline title='Experience' items={experience} />
      <Timeline title='Education' items={education} />
    </div>
    <Button asChild className='mt-10'>
      <a href={profile.resumeUrl} download><Download /> Download resume (PDF)</a>
    </Button>
  </Section>
);
