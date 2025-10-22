'use client';
import useSWR from 'swr';
import Layout from './Layout';
const fetcher = (url)=> fetch(url).then(r=>r.json());
export default function UsersPage(){
  const { data } = useSWR('/api/users', fetcher);
  const users = data?.data || [];
  return (
    <Layout>
      <div>
        <div className='flex items-center justify-between'><h1 className='text-xl font-semibold'>Users</h1><button className='px-3 py-2 bg-indigo-600 text-white rounded'>Sync Azure</button></div>
        <div className='mt-4 bg-white dark:bg-[#071827] p-4 rounded shadow-sm'><ul className='divide-y'>{users.map(u=>(<li key={u._id} className='py-3'><div className='font-medium'>{u.name}</div><div className='text-sm text-slate-500 dark:text-slate-300'>{u.email} • {u.role}</div></li>))}</ul></div>
      </div>
    </Layout>
  );
}
