import { Button } from '@/components/ui/button';
import { profile } from '@/constants';

export const Profile = () => (
  <section id='hero' className='flex min-h-[80vh] scroll-mt-8 flex-col items-start justify-center gap-6 py-16'>
    <img src={profile.avatar} alt={profile.name} className='size-50 rounded-full border-2 border-primary object-cover' />
    <p className='text-primary'>{profile.role}</p>
    <h1 className='text-4xl font-bold sm:text-6xl'>Hi, I'm {profile.name}</h1>
    <p className='max-w-xl text-lg text-muted-foreground'>{profile.tagline}</p>
    <div className='flex flex-wrap gap-3'>
      <Button asChild><a href='#projects'>View projects</a></Button>
      <Button asChild variant='outline'><a href='#contact'>Get in touch</a></Button>
    </div>
  </section>
);
