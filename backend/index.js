import express from 'express'
import { batchRead } from './dbf-database.js'
import cors from 'cors'

const PORT = 5000;

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', async (req, res) => {
    try {
        res.status(200).json(await batchRead());
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: err.code === 'ENOENT' ? 'DBF file not found' : 'Failed to read DBF',
        });
    }
})

app.post('/', (req, res) => {
    console.log(req.body);
    res.status(200).json('Сервер работает')

})

app.listen(PORT, () => console.log('SERVER STARTTED ON PORT ' + PORT))