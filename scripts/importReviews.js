const pool = require('../db');
const reviews = require('../json/notes.json');

function createSlug(companyName) {
    return companyName
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-');
}

async function importReviews() {
    try {
        for (const review of reviews) {
            const companyName = review.company.trim();
            const companySlug = createSlug(companyName);

            const companyResult = await pool.query(
                `INSERT INTO companies (slug, name)
                 VALUES ($1, $2)
                 ON CONFLICT (name) DO UPDATE
                 SET name = EXCLUDED.name
                 RETURNING id`,
                [companySlug, companyName]
            );

            const companyId = companyResult.rows[0].id;

            // or without EXCLUDED option 2
            // await pool.query(
            //     `INSERT INTO companies (slug, name)
            //      VALUES ($1, $2)
            //          ON CONFLICT (name) DO NOTHING`,
            //     [companySlug, companyName]
            // );
            // const companyResult = await pool.query(
            //     `SELECT id FROM companies WHERE name = $1`,
            //     [companyName]
            // );
            //
            // const companyId = companyResult.rows[0].id;

            await pool.query(
                `INSERT INTO reviews (
                    id,
                    user_id,
                    company_id,
                    rating,
                    review,
                    created_at
                )
                VALUES ($1, $2, $3, $4, $5, $6)
                ON CONFLICT (id) DO NOTHING`,
                [
                    review.id,
                    review.userId,
                    companyId,
                    review.rating,
                    review.review,
                    review.date,
                ]
            );
        }

        console.log(`Imported reviews: ${reviews.length}`);
    } catch (error) {
        console.error('Failed to import reviews:', error.message);
    } finally {
        await pool.end();
    }
}

importReviews();
