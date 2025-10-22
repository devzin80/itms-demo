'use client';
import Layout from './Layout';
export default function SettingsPage(){
  return (
    <Layout>
      <div>
        <h1 className='text-xl font-semibold'>Settings</h1>
        <div className='mt-4 bg-white dark:bg-[#071827] p-4 rounded shadow-sm'><h3 className='font-medium'>Azure Integration (Mock)</h3><p className='text-sm text-slate-500 mt-2'>Use the mock sync endpoint to import users & devices for demo purposes.</p><div className='mt-3 flex gap-2'><button onClick={async ()=>{ const res=await fetch('/api/sync', { method:'POST' }); const json=await res.json(); alert('Synced: ' + JSON.stringify(json)); }} className='px-3 py-2 bg-indigo-600 text-white rounded'>Run mock sync</button><a href='/settings/import' className='px-3 py-2 bg-white border rounded'>CSV Import Wizard</a><a href='/settings/labels' className='px-3 py-2 bg-white border rounded'>Print Labels</a></div></div>
      </div>
    </Layout>
  );
}
