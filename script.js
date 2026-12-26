'use strict';
const form=document.querySelector('#access'),key=document.querySelector('#key'),gate=document.querySelector('#gate'),record=document.querySelector('#record'),status=document.querySelector('#status');
function authorized(value){return value.trim().toUpperCase()==='UMBRA';}
form.addEventListener('submit',event=>{event.preventDefault();if(!authorized(key.value)){status.textContent='Autorización denegada. Comprueba la clave recuperada';return;}status.textContent='';gate.hidden=true;record.hidden=false;record.focus();});
document.querySelector('#close').addEventListener('click',()=>{record.hidden=true;gate.hidden=false;key.value='';key.focus();});
