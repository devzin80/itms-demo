'use client';
import { useAuth } from '../utils/auth';
export default function SignInPage(){ const { loginAs } = useAuth(); return (<div style={{padding:20}}><h1 className='text-2xl font-semibold'>Sign in (demo)</h1><p className='text-sm text-slate-500'>Choose role to preview the UI</p><div className='mt-4 flex gap-2'><button onClick={()=>loginAs('Admin')} className='px-3 py-2 bg-indigo-600 text-white rounded'>Sign in as Admin</button><button onClick={()=>loginAs('Staff')} className='px-3 py-2 bg-white border rounded'>Sign in as Staff</button></div></div>); }
