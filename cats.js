import express from 'express'
import conexao from './db.js'
const app = express()
const PORT = 3001

app.use(express.json())

//Rotas
//Busca por Nome da Categoria
app.get('/cats', async (req, res) => {
    const { nome_categoria } = req.query

    try {
        if (nome_categoria) {
            const sql = 'SELECT * FROM tbCats WHERE nome_categoria LIKE ?'
            const [linhas] = await conexao.query(sql, [`%${nome_categoria}%`])

            if (linhas.length === 0) {
                return res.status(404).json({
                    mensagem: "Nenhum Nome de Categoria foi Encontrada."
                })
            }
            return res.json(linhas)
        }
        //Busca Todas os Nomes das Categorias
        const [linhas] = await conexao.query('select * from tbCats')
        res.json(linhas)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar os Nomes das Categorias no Banco de Dados.'
        })
    }
})

// //Busca por Código
app.get('/cats/:codCat', async (req, res) => {
    const { codCat } = req.params

    try {
        const [linhas] = await
            conexao.query(
                'select * from tbCats where codCat = ?', [codCat])
        if (linhas.length === 0) {
            return res.status(404).json({
                mensagem: 'Categoria não Encontrada.'
            })
        }
        res.json(linhas[0])
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar Categoria no Banco de Dados.'
        })
    }
})

// //Inserindo Categorias
app.post('/cats', async (req, res) => {
    const { nome_categoria, descricao } = req.body
    try {
        const sql = 'INSERT into tbCats(nome_categoria, descricao) VALUES ( ? ,  ? )'
        const [resultado] = await conexao.query(sql, [nome_categoria, descricao])
        res.status(201).json({
            mensagem: 'Categoria Cadastrada com Sucesso.',
            categoria: {
                codCat: resultado.insertId,
                nome_categoria,
                descricao,
            }
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Cadastrar Categoria.'
        })
    }
})

// //Alterando as Categorisa
app.put('/cats/:codCat', async (req, res) => {
    const { codCat } = req.params
    const { nome_categoria, descricao } = req.body

    try {
        const sql = 'UPDATE tbCats SET nome_categoria=?, descricao=? WHERE codCat=?'
        const [resultado] = await conexao.query(sql, [nome_categoria, descricao, codCat])

        //affectedRows - Verifica se é possível alterar os valores de um Array
        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Categoria não Encontrada para ser Alterada.'
            })
        }
        res.json({
            mensagem: 'Categoria Alterada com Sucesso.',
            registro: {
                codCat: Number(codCat),
                nome_categoria,
                descricao
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Alterar a Categoria.'
        })
    }
})



// //Apaga a Categoria Selecionada por Código
app.delete('/cats/:codCat', async (req, res) => {
    const { codCat } = req.params

    try {
        const sql = 'delete from tbCats where codCat = ?'
        const [resultado] = await conexao.query(sql, [codCat])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Categoria não Encontrada para ser Excluída.'
            })
        }

        res.json({
            mensagem: 'Categoria Exluída com Sucesso',
            
        })

    } catch (error) {
        res.json({
            mensagem: 'Erro ao Excluir a Categoria.'
        })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})