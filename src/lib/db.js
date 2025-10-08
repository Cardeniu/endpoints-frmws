import { Pool } from 'pg'

const pool = new Pool(
    {
        host: 'localhost',
        user: 'postgres',
        password: 'carde4040',
        database: 'frameworks',
        port: 5432
    }
)

export default pool;