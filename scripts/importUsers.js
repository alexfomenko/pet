const pool = require('../db');
const users = require('../json/users.json');

async function importUsers() {
    try {
        for (const user of users) {
            await pool.query(
                `INSERT INTO users (
                    id,
                    name,
                    email,
                    password_hash,
                    created_at,
                    title,
                    city,
                    company,
                    bio,
                    avatar_url
                )
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
                ON CONFLICT (id) DO NOTHING`,
                [
                    user.id,
                    user.name,
                    user.email,
                    user.password,
                    user.createdAt,
                    user.title,
                    user.city,
                    user.company,
                    user.bio,
                    user.avatarUrl,
                ]
            );
        }

        console.log(`Imported users: ${users.length}`);
    } catch (error) {
        console.error('Failed to import users:', error.message);
    } finally {
        await pool.end();
    }
}

importUsers();



///
// let sql = 'select * from users where id < 10';
//
// let search = 'test';
// let searchSql = '';
//
// if (search !== null) {
//     searchSql = ` AND name = ${search}`;
// }
//
// let result = pg.pool.query(`${sql} ${searchSql}`);