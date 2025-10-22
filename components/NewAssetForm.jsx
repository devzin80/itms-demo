'use client';
import { useState } from 'react';
export default function NewAssetForm(){
  const [form,setForm] = useState({ name:'', serialNumber:'', category:'', location:'', status:'In Stock' });
  async function submit(e){ e.preventDefault(); const res = await fetch('/api/assets',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)}); if(res.ok) window.location.href='/assets'; else alert('Error creating asset'); }
  return (
    <form onSubmit={submit} className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
      <div><label className='block text-sm'>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className='mt-1 p-2 border rounded w-full'/></label></div>
      <div className='mt-2'><label className='block text-sm'>Serial<input value={form.serialNumber} onChange={e=>setForm({...form,serialNumber:e.target.value})} className='mt-1 p-2 border rounded w-full'/></label></div>
      <div className='mt-2 flex gap-2'><button type='submit' className='px-3 py-2 bg-indigo-600 text-white rounded'>Create</button></div>
    </form>
  );
}
