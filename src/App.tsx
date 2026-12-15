/**
 *  @copyright 2025 Luka Aitken
 *  @license Apache-2.0
 */

import { Sidebar } from '@/components/Sidebar';
import { FloatingMenu } from '@/components/FloatingMenu';
import { Profile } from '@/components/Profile';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Resume } from '@/components/Resume';
import { Contact } from '@/components/Contact';
import { profile } from '@/constants';
//import logo from '@/assets/logo.svg';

export const App = () => (
  <div className='min-h-screen'>
    <Sidebar />
    <FloatingMenu />
    <main className='mx-auto max-w-3xl px-6 lg:pr-24'>
      <Profile />
      <About />
      <Projects />
      <Resume />
      <Contact />
      <footer className='flex flex-col items-center gap-2 border-t border-border py-8 text-center text-sm text-muted-foreground'>
      <img src='\images\logos\logo-final.svg' alt={`${profile.name} logo`} className='-mb-2 h-14 w-auto' />  
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </footer>
    </main>
  </div>
);