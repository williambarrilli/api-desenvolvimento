import * as logic from '../logic/tarefaLogic.js';
export function obterTarefa(req,res){try{return res.status(200).json(logic.obterTarefa());}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function listarTarefas(req,res){try{return res.status(200).json(logic.listarTarefas(req.query));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function buscarTarefa(req,res){try{return res.status(200).json(logic.buscarTarefa(req.params.id));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function cadastrarTarefa(req,res){try{return res.status(201).json(logic.cadastrarTarefa(req.body??{}));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function atualizarTarefa(req,res){try{return res.status(200).json(logic.atualizarTarefa(req.params.id,req.body??{}));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function removerTarefa(req,res){try{return res.status(200).json(logic.removerTarefa(req.params.id));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function concluirTarefa(req,res){try{return res.status(200).json(logic.concluirTarefa(req.params.id));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function transferirTarefa(req,res){try{return res.status(200).json(logic.transferirTarefa(req.params.id,req.body??{}));}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}
export function resumo(req,res){try{return res.status(200).json(logic.resumo());}catch(e){return res.status(e.status??500).json({mensagem:e.message});}}