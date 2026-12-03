import * as r from '../repositories/usuarioRepository.js';
import {falha,buscarUsuario,tarefasUsuario,resumoUsuario} from './tarefaLogic.js';
export {buscarUsuario,tarefasUsuario,resumoUsuario};
export const listarUsuarios=()=>r.listar();
export function cadastrarUsuario({nome,email}){if(typeof nome!=='string'||!nome.trim()||typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email.trim()))falha(400,'Nome ou email inválido');email=email.trim().toLowerCase();if(r.listar().some(u=>u.email.trim().toLowerCase()===email))falha(409,'Email duplicado');return r.criar({nome:nome.trim(),email});}
export function removerUsuario(id){const u=buscarUsuario(id);if(tarefasUsuario(id).length)falha(409,'Usuário possui tarefas');r.remover(u.id);return u;}
