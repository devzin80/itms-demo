import dbConnect from '../../../../lib/db';
import Asset from '../../../../models/Asset';
import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';

export async function POST(req){
  await dbConnect();
  try{
    const body = await req.json(); // expect { ids: ['id1','id2', ...] } or empty -> all assets
    const ids = Array.isArray(body?.ids) ? body.ids : null;
    const assets = ids ? await Asset.find({ _id: { $in: ids } }) : await Asset.find({}).limit(200);
    const doc = new PDFDocument({ autoFirstPage: false, margin:36 });
    const chunks = [];
    doc.on('data', c=>chunks.push(c));
    const endPromise = new Promise((res,rej)=> doc.on('end', ()=> res(Buffer.concat(chunks))) );

    for(const a of assets){
      // generate QR PNG buffer (150x150)
      let qrBuffer = null;
      try{ qrBuffer = await QRCode.toBuffer(a.qrCode || a.serialNumber || a._id, { type: 'png', width: 200 }); }catch(e){ qrBuffer = null; }
      doc.addPage({ size: 'A4', margin:36 });
      doc.image(qrBuffer, doc.page.width/2 - 75, 100, { width:150, height:150 });
      doc.fontSize(14).text(a.name, { align: 'center', continued:false, baseline: 'middle' , y:270 });
      doc.fontSize(10).text(a.qrCode || a.serialNumber || a._id, { align:'center' , y:290 });
      doc.fontSize(9).text(a.location || '', { align:'center', y:310 });
    }

    doc.end();
    const pdfBuffer = await endPromise;
    return new Response(pdfBuffer, { status:200, headers: { 'Content-Type':'application/pdf', 'Content-Disposition':'attachment; filename="asset-labels.pdf"' } });
  }catch(err){
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status:500 });
  }
}
