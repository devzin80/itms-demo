'use client';
import { useState } from 'react';
import Papa from 'papaparse';

export default function CSVImport(){
  const [preview, setPreview] = useState(null);
  const [mapping, setMapping] = useState({ name: '', serialNumber: '', category: '', location: '', status: '' });
  const [rows, setRows] = useState([]);

  function handleFile(e){
    const file = e.target.files[0];
    if(!file) return;
    Papa.parse(file, { header: true, skipEmptyLines: true, complete: (results)=>{
      setPreview(results.meta.fields);
      setRows(results.data);
      // attempt auto-map common headers
      const headers = results.meta.fields.map(h => h.toLowerCase());
      setMapping({
        name: headers.includes('name') ? 'name' : headers.includes('device') ? 'device' : headers[0],
        serialNumber: headers.includes('serial') ? 'serial' : headers.includes('serialnumber') ? 'serialnumber' : headers.includes('sn') ? 'sn' : '',
        category: headers.includes('category') ? 'category' : '',
        location: headers.includes('location') ? 'location' : '',
        status: headers.includes('status') ? 'status' : ''
      });
    }});
  }

  async function importRows(){
    if(rows.length === 0) return alert('No rows to import');
    // map rows according to mapping
    const payload = rows.map(r => ({
      name: r[mapping.name] || r.name || r.Name,
      serialNumber: r[mapping.serialNumber] || r.serial || r.Serial || '',
      category: r[mapping.category] || r.category || r.Category || '',
      location: r[mapping.location] || r.Location || '',
      status: r[mapping.status] || r.status || r.Status || 'In Stock',
      purchaseDate: r.PurchaseDate || r.purchaseDate || undefined,
      warrantyEnd: r.WarrantyEnd || r.warrantyEnd || undefined,
      cost: r.Cost || r.cost || undefined
    }));
    const res = await fetch('/api/assets/bulk', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    const json = await res.json();
    if(res.ok) alert('Imported ' + json.created + ' rows'); else alert('Import failed: ' + JSON.stringify(json));
  }

  return (
    <div className='bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>
      <h3 className='font-medium'>CSV Import Wizard</h3>
      <p className='text-sm text-slate-500 mt-2'>Upload a CSV with headers — preview, map columns, and import.</p>
      <input className='mt-3' type='file' accept='.csv,text/csv' onChange={handleFile} />
      {preview && (<div className='mt-3'><div className='text-sm text-slate-500'>Detected headers: {preview.join(', ')}</div>
        <div className='mt-2 grid grid-cols-2 gap-2'>
          <label className='text-sm'>Name field<input value={mapping.name} onChange={e=>setMapping({...mapping,name:e.target.value})} className='mt-1 p-2 border rounded w-full'/></label>
          <label className='text-sm'>Serial field<input value={mapping.serialNumber} onChange={e=>setMapping({...mapping,serialNumber:e.target.value})} className='mt-1 p-2 border rounded w-full'/></label>
          <label className='text-sm'>Category field<input value={mapping.category} onChange={e=>setMapping({...mapping,category:e.target.value})} className='mt-1 p-2 border rounded w-full'/></label>
          <label className='text-sm'>Location field<input value={mapping.location} onChange={e=>setMapping({...mapping,location:e.target.value})} className='mt-1 p-2 border rounded w-full'/></label>
        </div>
        <div className='mt-3'><button onClick={importRows} className='px-3 py-2 bg-indigo-600 text-white rounded'>Import rows</button></div></div>)}
    </div>
  );
}
