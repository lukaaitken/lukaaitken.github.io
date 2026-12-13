import type { ReactNode } from 'react';

export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className='scroll-mt-8 py-16'>
    <h2 className='mb-8 text-3xl font-semibold'>{title}</h2>
    {children}
  </section>
);
