'use client';

import { MagneticButton } from '@/components';

import { NavbarBrand } from './brand';
import { NavbarList } from './list';

export function Navbar() {
  return (
    <nav className='absolute inset-x-0 top-0 z-10'>
      <div className='flex items-center justify-between px-8 py-4 text-background'>
        <NavbarBrand />
        <div className='flex items-center gap-8'>
          <div className='hidden lg:block'>
            <a href='mailto:fadelabderrahmane4@gmail.com'>
              <MagneticButton variant='outline' size='md' className='border-muted-foreground'>
                GET IN TOUCH
              </MagneticButton>
            </a>
          </div>
          <NavbarList />
        </div>
      </div>
    </nav>
  );
}
