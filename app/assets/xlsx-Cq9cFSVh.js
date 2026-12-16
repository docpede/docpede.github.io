var e=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function t(t){let n=0xffffffff;for(let r=0;r<t.length;r++)n=e[(n^t[r])&255]^n>>>8;return(n^0xffffffff)>>>0}function n(e){return{hora:e.getHours()<<11|e.getMinutes()<<5|Math.floor(e.getSeconds()/2),dia:Math.max(1980,e.getFullYear())-1980<<9|e.getMonth()+1<<5|e.getDate()}}function r(e,r=new Date){let i=new TextEncoder,{hora:a,dia:o}=n(r),s=[],c=[],l=0;for(let n of e){let e=i.encode(n.nome),r=t(n.dados),u=n.dados.length,d=new Uint8Array(30+e.length+u),f=new DataView(d.buffer);f.setUint32(0,67324752,!0),f.setUint16(4,20,!0),f.setUint16(6,2048,!0),f.setUint16(8,0,!0),f.setUint16(10,a,!0),f.setUint16(12,o,!0),f.setUint32(14,r,!0),f.setUint32(18,u,!0),f.setUint32(22,u,!0),f.setUint16(26,e.length,!0),f.setUint16(28,0,!0),d.set(e,30),d.set(n.dados,30+e.length),s.push(d);let p=new Uint8Array(46+e.length),m=new DataView(p.buffer);m.setUint32(0,33639248,!0),m.setUint16(4,20,!0),m.setUint16(6,20,!0),m.setUint16(8,2048,!0),m.setUint16(10,0,!0),m.setUint16(12,a,!0),m.setUint16(14,o,!0),m.setUint32(16,r,!0),m.setUint32(20,u,!0),m.setUint32(24,u,!0),m.setUint16(28,e.length,!0),m.setUint32(42,l,!0),p.set(e,46),c.push(p),l+=d.length}let u=c.reduce((e,t)=>e+t.length,0),d=new Uint8Array(22),f=new DataView(d.buffer);f.setUint32(0,0x6054b50,!0),f.setUint16(8,e.length,!0),f.setUint16(10,e.length,!0),f.setUint32(12,u,!0),f.setUint32(16,l,!0);let p=new Uint8Array(l+u+d.length),m=0;for(let e of[...s,...c,d])p.set(e,m),m+=e.length;return p}function i(e){return e.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f￾￿]/g,``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function a(e){let t=``,n=e+1;for(;n>0;){let e=(n-1)%26;t=String.fromCharCode(65+e)+t,n=Math.floor((n-1)/26)}return t}function o(e,t){let n=(e.replace(/[:\\/?*[\]]/g,` `).replace(/\s+/g,` `).trim()||`Planilha`).slice(0,31),r=n;for(let e=2;t.has(r.toLowerCase());e++)r=`${n.slice(0,31-String(e).length-1)} ${e}`;return t.add(r.toLowerCase()),r}function s(e){let[t,n,r]=e.split(`-`).map(Number);return Math.round((Date.UTC(t,n-1,r)-Date.UTC(1899,11,30))/864e5)}var c={negrito:1,moeda:2,percentual:3,decimal:4,data:5,inteiro:6},l=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="3"><numFmt numFmtId="164" formatCode="&quot;R$&quot;\\ #,##0.00"/><numFmt numFmtId="165" formatCode="0.0&quot;%&quot;"/><numFmt numFmtId="166" formatCode="0.0"/></numFmts>
<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>
<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>
<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="7">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="166" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="14" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="1" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;function u(e,t){return e===null||e===``?``:typeof e==`string`?`<c r="${t}" t="inlineStr"><is><t xml:space="preserve">${i(e)}</t></is></c>`:typeof e==`number`?Number.isFinite(e)?`<c r="${t}"><v>${e}</v></c>`:``:`data`in e?`<c r="${t}" s="${c.data}"><v>${s(e.data)}</v></c>`:`texto`in e?`<c r="${t}" s="${c.negrito}" t="inlineStr"><is><t xml:space="preserve">${i(e.texto)}</t></is></c>`:Number.isFinite(e.numero)?`<c r="${t}" s="${c[e.formato]}"><v>${e.numero}</v></c>`:``}function d(e){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${e.larguras?.length?`<cols>${e.larguras.map((e,t)=>`<col min="${t+1}" max="${t+1}" width="${e}" customWidth="1"/>`).join(``)}</cols>`:``}<sheetData>${e.linhas.map((e,t)=>`<row r="${t+1}">${e.map((e,n)=>u(e,`${a(n)}${t+1}`)).join(``)}</row>`).join(``)}</sheetData></worksheet>`}function f(e,t=new Date){if(e.length===0)throw Error(`A planilha precisa de pelo menos uma aba.`);let n=new Set,a=e.map(e=>({...e,nome:o(e.nome,n)})),s=new TextEncoder,c=(e,t)=>({nome:e,dados:s.encode(t)}),u=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
${a.map((e,t)=>`<Override PartName="/xl/worksheets/sheet${t+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join(`
`)}
</Types>`,f=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets>${a.map((e,t)=>`<sheet name="${i(e.nome)}" sheetId="${t+1}" r:id="rId${t+1}"/>`).join(``)}</sheets>
</workbook>`,p=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${a.map((e,t)=>`<Relationship Id="rId${t+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${t+1}.xml"/>`).join(`
`)}
<Relationship Id="rId${a.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;return r([c(`[Content_Types].xml`,u),c(`_rels/.rels`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`),c(`xl/workbook.xml`,f),c(`xl/_rels/workbook.xml.rels`,p),c(`xl/styles.xml`,l),...a.map((e,t)=>c(`xl/worksheets/sheet${t+1}.xml`,d(e)))],t)}var p=`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;export{p as TIPO_XLSX,t as crc32,f as gerarXlsx,o as nomeDaAba,a as nomeDaColuna,s as serieDaData,i as textoXml,r as zipGuardado};