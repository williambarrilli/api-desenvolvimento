export class Tarefa {
 constructor({id,titulo,descricao='',prioridade='media',concluida=false,usuarioId=null}) {
 if(typeof titulo!=='string'||!titulo.trim()) throw new Error('Título obrigatório');
 if(typeof descricao!=='string'||!['baixa','media','alta'].includes(prioridade)||typeof concluida!=='boolean') throw new Error('Dados inválidos');
 
 if(/^\d+$/.test(titulo.trim())) throw new Error("Título não pode conter somente números");
 Object.assign(this,{id,titulo:titulo.trim(),descricao,prioridade,concluida,usuarioId});
 }
}
