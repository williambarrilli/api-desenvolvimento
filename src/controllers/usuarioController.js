import * as logic from '../logic/usuarioLogic.js';
export function listarUsuarios(req,res){try{return res.status(200).json(logic.listarUsuarios());}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function buscarUsuario(req,res){try{return res.status(200).json(logic.buscarUsuario(req.params.id));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function cadastrarUsuario(req,res){try{return res.status(201).json(logic.cadastrarUsuario(req.body??{}));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function removerUsuario(req,res){try{return res.status(200).json(logic.removerUsuario(req.params.id));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function tarefasUsuario(req,res){try{return res.status(200).json(logic.tarefasUsuario(req.params.id));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function resumoUsuario(req,res){try{return res.status(200).json(logic.resumoUsuario(req.params.id));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}