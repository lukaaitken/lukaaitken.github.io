import { Section } from '@/components/Section';
import { profile, tools } from '@/constants';

export const About = () => (
  <Section id='about' title='About me'>
    <div className='space-y-4 text-muted-foreground'>
      {profile.bio.map((p) => <p key={p}>{p}</p>)}
    </div>
    <h3 className='mb-4 mt-10 text-xl font-semibold'>Tools I use</h3>
    <ul className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
      {tools.map((t) => (
        <li key={t.label} className='flex items-center gap-3 rounded-lg border border-border bg-card p-3'>
          <img src={t.imgSrc} alt='' className='size-6' />
          <span className='text-sm'>{t.label}</span>
        </li>
      ))}
    </ul>
  </Section>
);
