const $=selector=>document.querySelector(selector);
let receipt=null;
$("#year").textContent=new Date().getFullYear();
$("#portForm").addEventListener("submit",event=>{
 event.preventDefault();
 const form=event.currentTarget;
 // Only non-confidential demo details are used for the local acknowledgement.
 // The NIP is intentionally never read, transmitted, stored or printed.
 const value=name=>form.elements[name]?.value?.trim()||"";
 const folio="ONX-P-"+new Date().toISOString().slice(0,10).replaceAll("-","")+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
 receipt={folio,operador:value("operador"),tipoLinea:value("tipoLinea"),nombre:value("nombre"),correo:value("correo"),numero:value("numero"),celular:value("celular"),imei:value("imei"),curp:value("curp"),vencimiento:value("vencimiento"),fecha:new Date().toLocaleString("es-MX")};
 $("#folio").textContent=folio;
 $("#result").hidden=false;
 $("#result").scrollIntoView({behavior:"smooth"});
 form.reset();
});
$("#pdf").addEventListener("click",()=>{
 if(!receipt||!window.jspdf){alert("No se pudo preparar el PDF en este momento.");return;}
 const {jsPDF}=window.jspdf;const doc=new jsPDF();
 doc.setFillColor(8,43,85);doc.rect(0,0,210,42,"F");
 doc.setTextColor(255,255,255);doc.setFont("helvetica","bold");doc.setFontSize(22);doc.text("ONEX MOBILE",18,23);
 doc.setFontSize(10);doc.setFont("helvetica","normal");doc.text("PORTABILIDAD NUMÉRICA · ACUSE DE DEMOSTRACIÓN",18,33);
 doc.setTextColor(8,43,85);doc.setFont("helvetica","bold");doc.setFontSize(15);doc.text("Vista previa de solicitud",18,58);
 doc.setFontSize(11);doc.text("Folio local: "+receipt.folio,18,70);
 doc.setTextColor(35,48,65);doc.setFontSize(10);
 const rows=[["Compañía actual",receipt.operador],["Tipo de línea",receipt.tipoLinea],["Nombre",receipt.nombre],["Correo",receipt.correo],["Número a portar",receipt.numero],["Teléfono de contacto",receipt.celular],["IMEI",receipt.imei.slice(0,4)+"•••••••••••"],["CURP",receipt.curp.slice(0,4)+"••••••••••"],["Vencimiento del NIP",receipt.vencimiento],["Fecha de generación",receipt.fecha]];
 let y=84;rows.forEach(([label,value])=>{if(y>180){doc.addPage();y=25;}doc.setFont("helvetica","bold");doc.text(label+":",18,y);doc.setFont("helvetica","normal");doc.text(String(value),70,y);y+=11;});
 doc.setDrawColor(8,43,85);doc.line(18,190,192,190);
 doc.setFontSize(9);doc.setTextColor(120,60,30);
 doc.text("DOCUMENTO DE DEMOSTRACIÓN. No confirma que ONEX u otro operador haya",18,200);
 doc.text("recibido la solicitud. No contiene el NIP y no inicia el proceso de portabilidad.",18,206);
 doc.setTextColor(70,85,105);doc.text("Atención: 656 709 55 27 · servicios.digitales@hausdeus.mx",18,218);
 doc.save(receipt.folio+".pdf");
});