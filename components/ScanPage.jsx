'use client';
import { useEffect, useRef, useState } from 'react';
import Layout from './Layout';
import { Html5Qrcode } from 'html5-qrcode';
export default function ScanPage(){
  const [result, setResult] = useState(null);
  const qrcodeRegionId = 'qr-reader';
  const html5QrcodeScannerRef = useRef(null);
  useEffect(()=>{ return ()=>{ if(html5QrcodeScannerRef.current){ html5QrcodeScannerRef.current.stop().catch(()=>{}); } } },[]);
  async function startScanner(){
    try{
      const html5QrcodeScanner = new Html5Qrcode(qrcodeRegionId);
      html5QrcodeScannerRef.current = html5QrcodeScanner;
      await html5QrcodeScanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: 250 }, (decodedText)=>{ setResult(decodedText); html5QrcodeScanner.stop(); }, (error)=>{} );
    }catch(err){ alert('Camera not available or permission denied'); }
  }
  async function manual(){ const code = prompt('Paste QR/Asset code'); if(!code) return; setResult(code); }
  return (
    <Layout>
      <div>
        <h1 className='text-xl font-semibold'>Scan</h1>
        <p className='text-sm text-slate-500'>Open camera to scan QR codes (HTTPS required in production).</p>
        <div className='mt-4 flex gap-2'><button onClick={startScanner} className='px-3 py-2 bg-indigo-600 text-white rounded'>Open Camera</button><button onClick={manual} className='px-3 py-2 bg-white border rounded'>Manual lookup</button></div>
        <div id={qrcodeRegionId} className='mt-4' style={{width:320,height:240}}></div>
        {result && <div className='mt-4 bg-white dark:bg-[#071827] p-4 rounded shadow-sm'>Scanned: <strong>{result}</strong></div>}
        </div>
      </Layout>
    );
}
