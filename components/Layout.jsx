'use client';
import Link from 'next/link';
import { useAuth } from '../utils/auth';
export default function Layout({ children }){
  const { user, logout, toggleTheme } = useAuth();
  return (
    <div className='min-h-screen flex'>
      <aside className='w-72 bg-white dark:bg-[#071024] border-r p-4'>
        <div className='mb-6 flex items-center gap-3'><div className='h-10 w-10 bg-gradient-to-tr from-indigo-600 to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold'>IT</div><div><div className='font-semibold'>ITAM</div><div className='text-xs text-slate-500'>{process.env.NEXT_PUBLIC_APP_NAME||'ITAM Demo'}</div></div></div>
        <nav className='flex flex-col gap-2 text-sm'>
          <Link href='/' className='px-3 py-2 rounded hover:bg-slate-100 dark:hover:bg-[#0b1b2b]'>Dashboard</Link>
          <Link href='/assets' className='px-3 py-2 rounded hover:bg-slate-100 dark:hover:bg-[#0b1b2b]'>Assets</Link>
          <Link href='/scan' className='px-3 py-2 rounded hover:bg-slate-100 dark:hover:bg-[#0b1b2b]'>Scan</Link>
          <Link href='/users' className='px-3 py-2 rounded hover:bg-slate-100 dark:hover:bg-[#0b1b2b]'>Users</Link>
          <Link href='/settings' className='px-3 py-2 rounded hover:bg-slate-100 dark:hover:bg-[#0b1b2b]'>Settings</Link>
        </nav>
        <div className='mt-6 text-sm text-slate-600 dark:text-slate-300'>{user ? `Signed in as ${user.name}` : 'Not signed in'}</div>
        <div className='mt-3 flex gap-2'><button onClick={logout} className='px-3 py-2 bg-white dark:bg-[#071827] border rounded text-sm'>Sign out</button><button onClick={toggleTheme} className='px-3 py-2 bg-white dark:bg-[#071827] border rounded text-sm'>Toggle theme</button></div>
      </aside>
      <main className='flex-1 p-6'>{children}</main>
    </div>
  );
}
