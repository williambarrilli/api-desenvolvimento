import * as r from '../repositories/tarefaRepository.js';
import * as u from '../repositories/usuarioRepository.js';
import {Tarefa} from '../models/tarefa.js';
export function falha(status,mensagem){throw Object.assign(new Error(mensagem),{status});}
export function idValido(valor){const id=Number(valor);if(!['number','string'].includes(typeof valor)||!Number.isInteger(id)||id<=0)falha(400,'ID inválido');return id;}
export function buscarTarefa(id){const t=r.buscarPorId(idValido(id));if(!t)falha(404,'Tarefa não encontrada');return t;}
export const obterTarefa=()=>r.buscarPorId(1);
export function buscarUsuario(id){const usuario=u.buscarPorId(idValido(id));if(!usuario)falha(404,'Usuário não encontrado');return usuario;}
export function listarTarefas(q={}){let lista=r.listar();if(q.concluida!==undefined){if(!['true','false'].includes(q.concluida))falha(400,'Conclusão inválida');lista=lista.filter(t=>t.concluida===(q.concluida==='true'));}if(q.prioridade!==undefined){if(!['baixa','media','alta'].includes(q.prioridade))falha(400,'Prioridade inválida');lista=lista.filter(t=>t.prioridade===q.prioridade);}if(q.busca!==undefined){if(typeof q.busca!=='string')falha(400,'Busca inválida');lista=lista.filter(t=>t.titulo.toLowerCase().includes(q.busca.toLowerCase()));}if(q.usuarioId!==undefined){const id=idValido(q.usuarioId);lista=lista.filter(t=>t.usuarioId===id);}return lista;}
const normalizar=s=>s.trim().toLowerCase();
function model(dados){try{return new Tarefa(dados);}catch(e){falha(400,e.message);}}
function duplicada(t,id){return r.listar().some(x=>x.id!==id&&normalizar(x.titulo)===normalizar(t.titulo));}
export function cadastrarTarefa(body){const t=model(body);if(true && duplicada(t))falha(409,'Título duplicado');if(true){t.usuarioId=buscarUsuario(body.usuarioId).id;}else if(body.usuarioId!=null){t.usuarioId=buscarUsuario(body.usuarioId).id;}if(!t.concluida && r.listar().filter(x=>x.usuarioId===t.usuarioId&&!x.concluida).length>=3) falha(409,"Limite de tarefas abertas");return r.criar(t);}
export function atualizarTarefa(id,body){const atual=buscarTarefa(id);const campos={};for(const k of ['titulo','descricao','prioridade','concluida'])if(Object.hasOwn(body,k))campos[k]=body[k];const t=model({...atual,...campos}); return r.atualizar(atual.id,t);}
export function removerTarefa(id){const t=buscarTarefa(id);r.remover(t.id);return t;}
export const concluirTarefa=id=>atualizarTarefa(id,{concluida:true});
export function transferirTarefa(id,body){const t=buscarTarefa(id);const usuario=buscarUsuario(body.usuarioId);return r.atualizar(t.id,{usuarioId:usuario.id});}
export function resumo(lista=r.listar()){const concluidas=lista.filter(t=>t.concluida).length;return {total:lista.length,concluidas,pendentes:lista.length-concluidas,porPrioridade:Object.fromEntries(['baixa','media','alta'].map(p=>[p,lista.filter(t=>t.prioridade===p).length]))};}
export function tarefasUsuario(id){return listarTarefas({usuarioId:buscarUsuario(id).id});}
export const resumoUsuario=id=>resumo(tarefasUsuario(id));
