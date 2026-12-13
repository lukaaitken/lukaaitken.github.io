/**
 *  @copyright 2025 Luka Aitken
 *  @license Apache-2.0
 */

import { Sidebar } from '@/components/Sidebar';
import { FloatingMenu } from '@/components/FloatingMenu';
import { Profile } from '@/components/Profile';
import { Projects } from '@/components/Projects';
import { About } from '@/components/About';
import { Resume } from '@/components/Resume';
import { Contact } from '@/components/Contact';
import { profile } from '@/constants';

export const App = () => (
  <div className='min-h-screen'>
    <Sidebar />
    <FloatingMenu />
    <main className='mx-auto max-w-3xl px-6 lg:pr-24'>
      <Profile />
      <Projects />
      <About />
      <Resume />
      <Contact />
      <footer className='border-t border-border py-8 text-center text-sm text-muted-foreground'>
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  </div>
);
