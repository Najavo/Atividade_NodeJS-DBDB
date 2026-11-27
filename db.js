import mysql from 'mysql2/promise'

//Criação do 'Pool' (Função de Objeto)
const conexao = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbcats'
})

//Exportando a Criação do 'Pool'
export default conexao