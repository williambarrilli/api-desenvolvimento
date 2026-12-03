import fs from 'node:fs';
const caminho = new URL('../../data/usuarios.json',import.meta.url);
export const listar=()=>JSON.parse(fs.readFileSync(caminho,'utf8'));
const salvar=dados=>fs.writeFileSync(caminho,JSON.stringify(dados,null,2));
export const buscarPorId=id=>listar().find(x=>x.id===id)||null;
export function criar(dados){const lista=listar();const item={...dados,id:Math.max(0,...lista.map(x=>x.id))+1};lista.push(item);salvar(lista);return item;}
export function atualizar(id,dados){const lista=listar();const i=lista.findIndex(x=>x.id===id);if(i<0)return null;lista[i]={...lista[i],...dados,id};salvar(lista);return lista[i];}
export function remover(id){const lista=listar();salvar(lista.filter(x=>x.id!==id));return lista.some(x=>x.id===id);}
