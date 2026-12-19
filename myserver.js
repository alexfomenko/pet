const http = require('http');
const fs = require('fs').promises;
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const busboy = require('busboy');
const {v4: uuidv4} = require('uuid');
const pool = require('./db');
let url =  require("url");

let port = 3000;
const SECRET = 'super_secret_key';

const AVATARS_DIR = path.join(__dirname, 'uploads', 'avatars');

function sendResponse(res, responseCode, message) {
    res.writeHead(responseCode, {'Content-Type' : 'application/json'})
    res.end(JSON.stringify(message));
}

function sendStaticFile(res, filePath, contentType) {
    fs.readFile(path.join(__dirname, filePath))
        .then((data) => {
            res.writeHead(200, {'Content-type': contentType})
            res.end(data);
        })
        .catch(() => {
            res.writeHead(404, {'Content-type': 'text/plain'})
            res.end('File not found')
        })
}

// START SERVER
const server = http.createServer(async(req, res) => {
    // old way to getting pathname and query
    let parsedUrl = url.parse(req.url, true);
    let { pathname, query} = parsedUrl;

    // GET STATICS
    if(req.method === 'GET' && req.url === '/html/reviews') {
        sendStaticFile(res, 'html/reviews.html', 'text/html')
    }
     else if(req.method === 'GET' && req.url === '/html/test') {
        sendStaticFile(res, 'html/test.html', 'text/html')
    }
    else if(req.method === 'GET' && req.url === '/html/login') {
         sendStaticFile(res, 'html/login.html', 'text/html')
    }
    else if(req.method === 'GET' && req.url === '/html/signup') {
         sendStaticFile(res, 'html/signup.html', 'text/html')
    }
    else if(req.method === 'GET' && pathname=== '/html/companyReviews') { //changed req.url to pathname
        sendStaticFile(res, 'html/companyReviews.html', 'text/html')
    }
    else if(req.method === 'GET' && pathname === '/html/companyAbout') {
        sendStaticFile(res, 'html/companyAbout.html', 'text/html')
    }
    else if(req.method === 'GET' && pathname === '/html/personalProfile') {
        sendStaticFile(res, 'html/personalProfile.html', 'text/html')
    }
    else if(req.method === 'GET' && req.url === '/css/reviews.css') {
         sendStaticFile(res, 'css/reviews.css', 'text/css')
    }
    else if(req.method === 'GET' && req.url === '/css/auth.css') {
         sendStaticFile(res, 'css/auth.css', 'text/css')
    }
    else if(req.method === 'GET' && req.url === '/css/companyReviews.css') {
        sendStaticFile(res, 'css/companyReviews.css', 'text/css')
    }
    else if(req.method === 'GET' && req.url === '/css/companyAbout.css') {
        sendStaticFile(res, 'css/companyAbout.css', 'text/css')
    }
    else if(req.method === 'GET' && req.url === '/css/personalProfile.css') {
        sendStaticFile(res, 'css/personalProfile.css', 'text/css')
    }
    else if(req.method === 'GET' && req.url === '/css/common.css') {
        sendStaticFile(res, 'css/common.css', 'text/css')
    }
    else if(req.method === 'GET' && req.url === '/views/oldFirstScript.js') {
         sendStaticFile(res, 'views/oldFirstScript.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/views/reviewsView.js') {
         sendStaticFile(res, 'views/reviewsView.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/views/personalAccountView.js') {
        sendStaticFile(res, 'views/personalAccountView.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/api/authApi.js') {
         sendStaticFile(res, 'api/authApi.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/api/reviewsApi.js') {
         sendStaticFile(res, 'api/reviewsApi.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/reviewButton.js') {
         sendStaticFile(res, 'components/reviews/reviewButton.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/sendReviewForm.js') {
         sendStaticFile(res, 'components/reviews/sendReviewForm.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/newReviewRow.js') {
         sendStaticFile(res, 'components/reviews/newReviewRow.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/reviewsPagination.js') {
         sendStaticFile(res, 'components/reviews/reviewsPagination.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/reviewsFilterBar.js') {
        sendStaticFile(res, 'components/reviews/reviewsFilterBar.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/reviewsSortBar.js') {
        sendStaticFile(res, 'components/reviews/reviewsSortBar.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/reviewsSearchBar.js') {
        sendStaticFile(res, 'components/reviews/reviewsSearchBar.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/reviewsAppState.js') {
        sendStaticFile(res, 'components/reviews/reviewsAppState.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/logOut.js') {
        sendStaticFile(res, 'components/reviews/logOut.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyReviewsState.js') {
        sendStaticFile(res, 'components/company/companyReviewsState.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/utils/utils.js') {
         sendStaticFile(res, 'utils/utils.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/reviews/reviewRowActions.js') {
         sendStaticFile(res, 'components/reviews/reviewRowActions.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/views/logInView.js') {
         sendStaticFile(res, 'views/logInView.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/views/signUpView.js') {
         sendStaticFile(res, 'views/signUpView.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/views/companyReviewsView.js') {
        sendStaticFile(res, 'views/companyReviewsView.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/views/companyAboutView.js') {
        sendStaticFile(res, 'views/companyAboutView.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/companyReviewsState.js') {
        sendStaticFile(res, 'companyReviewsState.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyReviewsFilterBar.js') {
        sendStaticFile(res, '/components/company/companyReviewsFilterBar.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/api/companyApi.js') {
        sendStaticFile(res, 'api/companyApi.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyReviewAricle.js') {
        sendStaticFile(res, 'components/company/companyReviewAricle.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyReviewsSortBar.js') {
        sendStaticFile(res, 'components/company/companyReviewsSortBar.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyGradeCard.js') {
        sendStaticFile(res, 'components/company/companyGradeCard.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyReviewsPagination.js') {
        sendStaticFile(res, 'components/company/companyReviewsPagination.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyReviewForm.js') {
        sendStaticFile(res, 'components/company/companyReviewForm.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/company/companyAboutRender.js') {
        sendStaticFile(res, '/components/company/companyAboutRender.js', 'application/javascript')
    }
    // profile
    else if(req.method === 'GET' && req.url === '/components/profile/profileHeader.js') {
        sendStaticFile(res, 'components/profile/profileHeader.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/profile/profileTabs.js') {
        sendStaticFile(res, 'components/profile/profileTabs.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/profile/emptyProfile.js') {
        sendStaticFile(res, 'components/profile/emptyProfile.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/profile/fillProfile.js') {
        sendStaticFile(res, 'components/profile/fillProfile.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/profile/completedProfile.js') {
        sendStaticFile(res, 'components/profile/completedProfile.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/profile/reviewsProfile.js') {
        sendStaticFile(res, 'components/profile/reviewsProfile.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/profile/profileRouter.js') {
        sendStaticFile(res, 'components/profile/profileRouter.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/api/personalProfileApi.js') {
        sendStaticFile(res, 'api/personalProfileApi.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/common/authNav.js') {
        sendStaticFile(res, '/components/common/authNav.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/common/pagination.js') {
        sendStaticFile(res, '/components/common/pagination.js', 'application/javascript')
    }
    else if(req.method === 'GET' && req.url === '/components/common/countChars.js') {
        sendStaticFile(res, '/components/common/countChars.js', 'application/javascript')
    }

    //GETTING COMPANIES FOR SEND FORM
    if(req.method === "GET" && req.url.startsWith("/get-companies")) {
        try {
            const result = await pool.query(
                `SELECT name FROM companies
            ORDER BY name`
            );

            const allCompanies = result.rows.map((company) => company.name);
            return sendResponse(res, 200, allCompanies);
        }
        catch (error) {
            console.error('Failed to load companies:', error);
            return sendResponse(res, 500, {message: 'Failed to load companies',});
        }
    }

    // GET ALL REVIEWS
        if(req.method === 'GET' && req.url.startsWith('/get-reviews')) {
            const page = Math.max(parseInt(query.page) || 1, 1);
            const limit = Math.max(parseInt(query.limit) || 10, 1);
            const company = query.company;
            const search = query.search?.trim();
            const sorting = query.sort;

            // values; conditions > where
            const conditions = [];
            const values = [];

            if(company && company !== 'all') {
                values.push(company);
                conditions.push(`c.name ILIKE $${values.length}`);
            }

            if(search) {
                values.push(`%${search}%`);
                const searchParameter = `$${values.length}`;

                conditions.push(`(r.review ILIKE ${searchParameter} OR c.name ILIKE ${searchParameter} OR COALESCE(u.name, 'Anonymous') ILIKE ${searchParameter} )`);
            }

            const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

            let orderBy = 'r.created_at DESC';

            if(sorting === 'date_old_to_new') orderBy = 'r.created_at ASC';
            else if(sorting === 'rating_low_to_high') orderBy = 'r.rating ASC';
            else if(sorting === 'rating_high_to_low') orderBy = 'r.rating DESC';

            try {
                // 1 request get all reviews matching the query parameters
                const countResult = await pool.query(
                    `SELECT COUNT(*) AS total FROM reviews r
             JOIN companies c ON c.id = r.company_id
             LEFT JOIN users u ON u.id = r.user_id
             ${where}`,
                    values
                );

                const totalItems = Number(countResult.rows[0].total);
                const totalPages = Math.ceil(totalItems / limit);
                const offset = (page - 1) * limit;

                const limitParameter = `$${values.length + 1}`;
                const offsetParameter = `$${values.length + 2}`;

                // 2nd reviews get all reviews on specific page matching the query parameters
                const reviewsResult = await pool.query(
                    `SELECT r.id, r.user_id AS "userId", c.name AS company, r.rating, r.review, r.created_at AS date, COALESCE(u.name, 'Anonymous') AS "userName" FROM reviews r
             JOIN companies c ON c.id = r.company_id
             LEFT JOIN users u ON u.id = r.user_id
             ${where}
             ORDER BY ${orderBy}
             LIMIT ${limitParameter}
             OFFSET ${offsetParameter}`,

                    [...values, limit, offset]
                );

                return sendResponse(res, 200, {
                    page,
                    limit,
                    items: reviewsResult.rows,
                    totalItems,
                    totalPages,
                    filter: company || null,
                });
            }
            catch (error) {
                console.error('Failed to load reviews:', error);
                return sendResponse(res, 500, {message: 'Failed to load reviews',});
            }
        }

    //GET COMPANY ABOUT INFO
    if(req.method === 'GET' && /^\/companies\/([\w\s-]|%20)+$/.test(pathname)) {
        const companySlug = decodeURIComponent(pathname.split('/')[2]).toLowerCase();

        try {
            const result = await pool.query(
                `SELECT
                slug,
                name,
                location,
                employees,
                work_format AS "workFormat",
                languages,
                avg_interview_time AS "avgInterviewTime",
                description
             FROM companies
             WHERE slug = $1`,
                [companySlug]
            );

            if(result.rows.length === 0) {
                return sendResponse(res, 404, {
                    message: 'Company not found',
                });
            }
            return sendResponse(res, 200, result.rows[0]);
        } catch (error) {
            console.error('Failed to load company:', error);
            return sendResponse(res, 500, {
                message: 'Failed to load company',
            });
        }
    }

    // GET COMPANY REVIEWS
    // console.log(pathname);
    // console.log("path 1", /^\/companies\/[\w\s]+\/reviews$/.test(pathname))

        // GET COMPANY REVIEWS
        if(req.method === 'GET' && /^\/companies\/[\w\s]+\/reviews$/.test(pathname)) {
            const company = pathname.split('/')[2];
            const page = Math.max(parseInt(query.page) || 1, 1);
            const limit = Math.max(parseInt(query.limit) || 3, 1);
            const filter = parseInt(query.filter);
            const sort = query.sort;

            const conditions = ['LOWER(c.name) = LOWER($1)',];
            const values = [company,];

            if(filter && !Number.isNaN(filter)) {
                values.push(filter);
                conditions.push(`r.rating = $${values.length}`);
            }

            const where = `WHERE ${conditions.join(' AND ')}`;

            let orderBy = '';
            if(sort === 'newest') orderBy = 'ORDER BY r.created_at DESC';
            else if(sort === 'oldest') orderBy = 'ORDER BY r.created_at ASC';

            try {
                const countResult = await pool.query(
                    `SELECT COUNT(*) AS total
             FROM reviews r
             JOIN companies c
                 ON c.id = r.company_id
             ${where}`,
                    values
                );

                const reviewsTotalNumber = Number(countResult.rows[0].total);
                const pagesTotalNumber = Math.ceil(reviewsTotalNumber / limit);
                const offset = (page - 1) * limit;
                const limitParameter = `$${values.length + 1}`;
                const offsetParameter = `$${values.length + 2}`;

                const reviewsResult = await pool.query(
                    `SELECT
                r.id,
                r.user_id AS "userId",
                c.name AS company,
                r.rating,
                r.review,
                r.created_at AS date,
                COALESCE(
                    u.name,
                    'Anonymous'
                ) AS "userName"
             FROM reviews r
             JOIN companies c
                 ON c.id = r.company_id
             LEFT JOIN users u
                 ON u.id = r.user_id
             ${where}
             ${orderBy}
             LIMIT ${limitParameter}
             OFFSET ${offsetParameter}`,
                    [...values, limit, offset]
                );

                return sendResponse(res, 200, {
                    company,
                    page,
                    limit,
                    filter: filter || null,
                    sort: sort || null,
                    items: reviewsResult.rows,
                    reviewsTotalNumber,
                    pagesTotalNumber,
                });
            } catch (error) {
                console.error('Failed to load company reviews:', error);
                return sendResponse(res, 500, {
                    message: 'Failed to load company reviews',
                });
            }
        }
    // console.log("Log 1")
    // console.log(pathname);
    // console.log("path2", /^\/companies\/[\w\s]+\/reviews\/stats/.test(pathname))

    // GET COMPANY GRADES
    if(req.method === 'GET' && /^\/companies\/[\w\s]+\/reviews\/stats$/.test(pathname)) {
        // Из /companies/Kedi/reviews/stats получаем Kedi.
        const company = pathname.split('/')[2];

        try {
            // ЗАПРОС №1 Группируем существующие отзывы по оценке.
            // Если у компании нет оценки 4, PostgreSQL строку с rating = 4 не вернёт.
            const ratingsResult = await pool.query(
                `SELECT
                r.rating,
                COUNT(*)::integer AS quantity
             FROM reviews r
             JOIN companies c
                 ON c.id = r.company_id
             WHERE LOWER(c.name) = LOWER($1)
             GROUP BY r.rating
             ORDER BY r.rating DESC`,
                [company]
            );
            // Для Kedi результат будет примерно таким:
            // [
            //     {rating: 5, quantity: 1},
            //     {rating: 3, quantity: 1},
            //     {rating: 2, quantity: 1},
            //     {rating: 1, quantity: 2},
            // ]
            // Оценки 4 здесь нет, потому что таких отзывов нет.

            // ЗАПРОС №2 Считаем общее количество отзывов и среднюю оценку компании.
            const totalsResult = await pool.query(
                `SELECT
                COUNT(*)::integer AS total,
                AVG(r.rating)::double precision AS average
             FROM reviews r
             JOIN companies c
                 ON c.id = r.company_id
             WHERE LOWER(c.name) = LOWER($1)`,
                [company]
            );
            // totalsResult.rows содержит одну строку:
            // [
            //     {
            //         total: 5,
            //         average: 2.4
            //     }
            // ]

            const total = totalsResult.rows[0].total;
            const average = totalsResult.rows[0].average;

            // Создаём Map для быстрого поиска количества отзывов по оценке. Получится примерно: 5 → 1 3 → 1 2 → 1 1 → 2
            const quantitiesByRating = new Map(
                ratingsResult.rows.map((row) => {
                    return [row.rating, row.quantity,];
                })
            );

            // Это полный список возможных оценок. Благодаря ему в ответ попадёт и отсутствующая оценка 4.
            const allRatings = [5, 4, 3, 2, 1];
            const ratings = allRatings.map((rating) => {
                // Ищем количество отзывов с текущей оценкой. Если оценки нет в результате SQL, используем 0.
                const quantity = quantitiesByRating.get(rating) ?? 0;
                // Если отзывов нет вообще, процент равен 0. Иначе: количество этой оценки * 100 / все отзывы.
                const percentage = total === 0 ? 0 : quantity * 100 / total;

                return {
                    rating,
                    quantity,
                    percentage,
                };
            });

            // Если отзывов нет, AVG возвращает null. Иначе округляем среднюю оценку в JavaScript.
            const avgRating = average === null
                ? null
                : Math.round(average);

            return sendResponse(res, 200, {
                avgRating,
                ratings,
            });
        } catch (error) {
            console.error('Failed to calculate company grades:', error);
            return sendResponse(res, 500, {
                message: 'Failed to calculate company grades',
            });
        }
    }

    // POST REVIEW
    if(req.method === 'POST' && req.url === '/submit-review') {
        // Получаем токен, если пользователь авторизован.
        const token = req.headers.authorization?.split(' ')[1] ?? null;
        // У анонимного пользователя userId будет null.
        let userId = null;
        if(token) {
            try {
                const decodedData = jwt.verify(token, SECRET);
                userId = decodedData.userId;
            } catch {
                return sendResponse(res, 401, {
                    message: 'Invalid token',
                });
            }
        }
        // Получаем тело запроса.
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', async () => {
            let parsedJson;
            // Проверяем, что клиент прислал правильный JSON.
            try {
                parsedJson = JSON.parse(body);
            } catch {
                return sendResponse(res, 400, {
                    message: 'The received JSON is invalid',
                });
            }
            // Данные нового отзыва.
            const company = typeof parsedJson.company === 'string' ? parsedJson.company.trim() : '';
            const rating = Number(parsedJson.rating);
            const review = typeof parsedJson.review === 'string' ? parsedJson.review.trim() : '';

            if(!company) return sendResponse(res, 400, { message: 'Company is required',});
            if(!Number.isInteger(rating) || rating < 1 || rating > 5) {
                return sendResponse(res, 400, {
                    message: 'Rating must be an integer from 1 to 5',
                });
            }
            if(!review) return sendResponse(res, 400, {message: 'Review is required',});

            try {
                // В reviews хранится не название компании, а её ID. Поэтому сначала находим компанию по названию.
                const companyResult = await pool.query(
                    `SELECT id
                     FROM companies
                     WHERE LOWER(name) = LOWER($1)`,
                    [company]
                );
                // Если такой компании нет.
                if(companyResult.rows.length === 0) {
                    return sendResponse(res, 404, {
                        message: 'Company not found',
                    });
                }
                // Получаем ID найденной компании.
                const companyId = companyResult.rows[0].id;
                // Создаём ID нового отзыва.
                const reviewId = uuidv4();

                // Добавляем отзыв в PostgreSQL. created_at не передаём: PostgreSQL сам поставит текущую дату.
                const reviewResult = await pool.query(
                    `INSERT INTO reviews (
                        id,
                        user_id,
                        company_id,
                        rating,
                        review
                     )
                     VALUES ($1, $2, $3, $4, $5)
                     RETURNING
                        id,
                        user_id AS "userId",
                        created_at AS date`,
                    [reviewId, userId, companyId, rating, review,]
                );

                // По умолчанию отзыв анонимный.
                let userName = 'Anonymous';
                // Если пользователь авторизован, получаем его имя из PostgreSQL.
                if(userId) {
                    const userResult = await pool.query(
                        `SELECT name
                         FROM users
                         WHERE id = $1`,
                        [userId]
                    );
                    userName = userResult.rows[0]?.name ?? 'Anonymous';
                }
                // Данные, которые вернул INSERT.
                const addedReview = reviewResult.rows[0];

                return sendResponse(res, 201, {
                    success: true,
                    message: 'Your review has been added',
                    id: addedReview.id,
                    userId: addedReview.userId,
                    userName,
                    date: addedReview.date,
                });
            } catch(error) {
                console.error('Failed to add review:', error);
                return sendResponse(res, 500, {
                    message: 'Failed to add review',
                });
            }
        });
        return;
    }

    // UPDATE REVIEW
    if(req.method === 'PUT' && req.url.startsWith('/update-review/')) {
        const id = pathname.split('/')[2];
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', async () => {
            let parsedJson;
            try {
                parsedJson = JSON.parse(body);
            } catch {
                return sendResponse(res, 400, {
                    message: 'The received JSON is invalid',
                });
            }

            const company = typeof parsedJson.company === 'string' ? parsedJson.company.trim() : '';
            const rating = Number(parsedJson.rating);
            const review = typeof parsedJson.review === 'string' ? parsedJson.review.trim() : '';

            if(!company) return sendResponse(res, 400, { message: 'Company is required',});

            if(!Number.isInteger(rating) || rating < 1 || rating > 5) {
                return sendResponse(res, 400, {
                    message: 'Rating must be an integer from 1 to 5',
                });
            }

            if(!review) return sendResponse(res, 400, { message: 'Review is required',});

            try {
                // Находим ID компании.
                const companyResult = await pool.query(
                    `SELECT id
                     FROM companies
                     WHERE LOWER(name) = LOWER($1)`,
                    [company]
                );
                if(companyResult.rows.length === 0) {
                    return sendResponse(res, 404, {
                        message: 'Company not found',
                    });
                }
                const companyId = companyResult.rows[0].id;

                // Обновляем отзыв.
                const updateResult = await pool.query(
                    `UPDATE reviews
                     SET
                        company_id = $1,
                        rating = $2,
                        review = $3
                     WHERE id = $4
                     RETURNING
                        id,
                        user_id AS "userId",
                        rating,
                        review,
                        created_at AS date`,
                    [companyId, rating, review, id,]
                );

                if(updateResult.rows.length === 0) {
                    return sendResponse(res, 404, {
                        message: 'Review not found',
                    });
                }
                const updatedReview = updateResult.rows[0];

                return sendResponse(res, 200, {
                    ...updatedReview,
                    company,
                });
            } catch(error) {
                console.error('Failed to update review:', error);
                return sendResponse(res, 500, {
                    message: 'Failed to update review',
                });
            }
        });
        return;
    }

    // DELETE REVIEW
    if(req.method === 'DELETE' && req.url.startsWith('/delete-review/')) {
        // Из адреса /delete-review/uuid получаем ID отзыва.
        const id = pathname.split('/')[2];
        
        try {
            // Удаляем отзыв из PostgreSQL. RETURNING id возвращает ID удалённого отзыва.Если отзыв не найден, rows будет пустым массивом.
            const deleteResult = await pool.query(
                `DELETE FROM reviews
                 WHERE id = $1
                 RETURNING id`,
                [id]
            );

            if(deleteResult.rows.length === 0) {
                return sendResponse(res, 404, {
                    message: 'Review not found',
                });
            }
            const deletedReview = deleteResult.rows[0];

            return sendResponse(res, 200, {
                success: true,
                message: 'Review deleted',
                id: deletedReview.id,
            });
        } catch(error) {
            console.error('Failed to delete review:', error);
            return sendResponse(res, 500, {
                message: 'Failed to delete review',
            });
        }
    }

    // SIGN IN ENDPOINT
    if(req.method === 'POST' && req.url.startsWith('/sign-in')) {
        let body = '';

        req.on('data', (chunk) => { body += chunk;});

        req.on('end', async () => {
            let parsedJsonBody;
            // Проверяем полученный JSON.
            try {
                parsedJsonBody = JSON.parse(body || '{}');
            } catch {
                return sendResponse(res, 400, {
                    message: 'Invalid json',
                });
            }
            const {email, password} = parsedJsonBody;
            // Проверяем наличие email и password.
            if(!email || !password) {
                return sendResponse(res, 401, {
                    message: 'Invalid email or password',
                });
            }
            // Проверяем типы данных.
            if(typeof email !== 'string' || typeof password !== 'string') {
                return sendResponse(res, 401, {
                    message: 'Invalid email or password',
                });
            }

            try {
                // Ищем пользователя по email в PostgreSQL.
                const userResult = await pool.query(
                    `SELECT
                        id,
                        name,
                        email,
                        password_hash AS "passwordHash"
                     FROM users
                     WHERE LOWER(email) = LOWER($1)
                     LIMIT 1`,
                    [email.trim()]
                );

                // Если пользователя с таким email нет.
                if(userResult.rows.length === 0) {
                    return sendResponse(res, 401, {
                        message: 'Invalid email or password',
                    });
                }

                const user = userResult.rows[0];
                // Сравниваем пароль из формы с хешем пароля из PostgreSQL.
                const isMatch = await bcrypt.compare( password, user.passwordHash);
                if(!isMatch) {
                    return sendResponse(res, 401, {
                        message: 'Invalid email or password',
                    });
                }

                // Создаём токен.
                const token = jwt.sign({ userId: user.id, email: user.email,}, SECRET, { expiresIn: '1h',});

                // Отправляем ответ.
                return sendResponse(res, 200, {
                    message: 'User signed in successfully',
                    token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                    },
                });
            } catch(error) {
                console.error('Failed to sign in:', error);
                return sendResponse(res, 500, {
                    message: 'Server error',
                });
            }
        });
        return;
    }

    // SIGN UP ENDPOINT
    if(req.method === 'POST' && req.url.startsWith('/sign-up')) {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', async () => {
            let parsedJsonBody;
            // Проверяем JSON.
            try {
                parsedJsonBody = JSON.parse(body || '{}');
            } catch {
                return sendResponse(res, 400, {
                    message: 'Invalid json',
                });
            }

            let {name, email, password, confirmPassword,} = parsedJsonBody;

            // Проверяем обязательные поля.
            if(!name || !email || !password || !confirmPassword) {
                return sendResponse(res, 400, {
                    message: 'All fields required',
                });
            }
            // Проверяем типы данных.
            if(typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string' || typeof confirmPassword !== 'string') {
                return sendResponse(res, 400, {
                    message: 'Invalid values',
                });
            }

            // Удаляем пробелы.
            name = name.trim();
            email = email.trim().toLowerCase();

            if(!name) {
                return sendResponse(res, 400, {
                    message: 'Invalid name',
                });
            }
            if(email.length === 0 || email.length > 50) {
                return sendResponse(res, 400, {
                    message: 'Invalid email',
                });
            }
            if(password.length < 3 || password.length > 10) {
                return sendResponse(res, 400, {
                    message: 'Password length should be from 3 to 10 characters',
                });
            }
            if(password !== confirmPassword) {
                return sendResponse(res, 400, {
                    message: "Passwords don't match",
                });
            }

            try {
                // Проверяем, существует ли пользователь.
                const existingUserResult = await pool.query(
                    `SELECT id FROM users
                     WHERE LOWER(email) = LOWER($1)
                     LIMIT 1`,
                    [email]
                );

                if(existingUserResult.rows.length > 0) {
                    return sendResponse(res, 409, {message: 'User already exists',});
                }

                // Хешируем пароль.
                const passwordHash = await bcrypt.hash(
                    password,
                    10
                );

                // Создаём ID пользователя.
                const userId = uuidv4();

                // Добавляем пользователя в PostgreSQL. created_at база заполнит самостоятельно.
                const newUserResult = await pool.query(
                    `INSERT INTO users (
                        id,
                        name,
                        email,
                        password_hash
                     )
                     VALUES ($1, $2, $3, $4)

                     RETURNING
                        id,
                        name,
                        email`,
                    [userId, name, email, passwordHash,]
                );

                const newUser = newUserResult.rows[0];

                // Создаём токен для нового пользователя.
                const token = jwt.sign({ userId: newUser.id, email: newUser.email,}, SECRET, { expiresIn: '1h',});

                // Отправляем ответ
                return sendResponse(res, 200, {
                    message: 'User registered successfully',
                    token,
                    user: {
                        id: newUser.id,
                        name: newUser.name,
                        email: newUser.email,
                    },
                });
            } catch(error) {
                console.error('Failed to sign up:', error);
                return sendResponse(res, 500, {
                    message: 'Server error',
                });
            }
        });
        return;
    }

    // 1. Sign-up → создаёт юзера с id: "abc-123"
    // 2. Sign-up → кладёт "abc-123" в токен → отдаёт токен фронтенду
    // 3. Фронтенд → сохраняет токен (localStorage / cookie)
    // 4. PATCH /profile → фронтенд отправляет токен в заголовке
    // 5. Сервер → расшифровывает токен → достаёт userId: "abc-123"
    // 6. Ищет юзера по этому id

    // UPDATE PERSONAL PROFILE
    if(req.method === 'PATCH' && req.url === '/profile') {
        // Получаем токен.
        const token = req.headers.authorization?.split(' ')[1];
        if(!token) return sendResponse(res, 401, {message: 'Unauthorized',});

        // Получаем ID пользователя из токена.
        let decodedData;
        try {
            decodedData = jwt.verify(token, SECRET);
        } catch {
            return sendResponse(res, 401, {message: 'Invalid token',});
        }

        let body = '';
        req.on('data', (chunk) => {body += chunk;});

        req.on('end', async () => {
            let parsedJson;
            try {
                parsedJson = JSON.parse(body || '{}');
            } catch {
                return sendResponse(res, 400, {message: 'Invalid json',});
            }

            const {name, title, email, company, city, bio,} = parsedJson;

            // Если поле не передано, записываем null. В SQL COALESCE оставит старое значение, когда получает null.
            const nameValue = name === undefined ? null : String(name).trim();
            const titleValue = title === undefined ? null : String(title).trim();
            const emailValue = email === undefined ? null : String(email).trim();
            const companyValue = company === undefined ? null : String(company).trim();
            const cityValue = city === undefined ? null : String(city).trim();
            const bioValue = bio === undefined ? null : String(bio).trim();

            try {
                const updateResult = await pool.query(
                    `UPDATE users
                     SET name = COALESCE($1, name), title = COALESCE($2, title),email = COALESCE($3, email),company = COALESCE($4, company),city = COALESCE($5, city), bio = COALESCE($6, bio)
                     WHERE id = $7

                     RETURNING id, name, title, email, company, city, bio`,

                    [nameValue, titleValue, emailValue, companyValue, cityValue, bioValue, decodedData.userId,]
                );

                if(updateResult.rows.length === 0) return sendResponse(res, 404, {message: 'User not found',});

                const updatedUser = updateResult.rows[0];
                return sendResponse(res, 200, {
                    message: 'Profile updated',
                    user: updatedUser,
                });
            }

            catch(error) {
                // PostgreSQL возвращает код 23505, если такой email уже занят.
                if(error.code === '23505') return sendResponse(res, 409, { message: 'Email already exists',});
                console.error('Failed to update profile:', error);
                return sendResponse(res, 500, { message: 'Server error',});
            }
        });
        return;
    }
    
    // GET OWN PROFILE
    if(req.method === 'GET' && req.url === '/profile') {
        // Получаем токен.
        const token = req.headers.authorization?.split(' ')[1];
        if(!token) return sendResponse(res, 401, {message: 'Unauthorized',});

        // Получаем ID пользователя из токена.
        let tokenData;
        try {
            tokenData = jwt.verify(token, SECRET);
        } catch {
            return sendResponse(res, 401, {message: 'Invalid token',});
        }

        try {
            // Получаем пользователя из PostgreSQL.
            const userResult = await pool.query(
                `SELECT id, name, title, email, city, company, bio, avatar_url AS "avatarUrl" FROM users
                 WHERE id = $1`,

                [tokenData.userId]
            );

            // Пользователь из токена отсутствует в базе.
            if(userResult.rows.length === 0) return sendResponse(res, 400, {message: 'User not found',});

            const user = userResult.rows[0];
            return sendResponse(res, 200, {user,});
        }
        catch(error) {
            console.error('Failed to load profile:', error);
            return sendResponse(res, 500, { message: 'Server error',});
        }
    }

    // GET PUBLIC USER PROFILE
    if(req.method === 'GET' && req.url.startsWith('/users/')) {
        // Из /users/uuid получаем ID пользователя.
        const userId = pathname.split('/')[2];

        if(!userId) {return sendResponse(res, 400, {message: 'No user id provided',});}

        try {
            // Получаем только публичные данные пользователя.
            const userResult = await pool.query(
                `SELECT id, name, city, company, bio, avatar_url AS "avatarUrl" FROM users
                 WHERE id = $1`,

                [userId]
            );

            if(userResult.rows.length === 0) return sendResponse(res, 404, {message: 'User not found',});
            const user = userResult.rows[0];
            return sendResponse(res, 200, {
                user,
            });
        }
        catch(error) {
            console.error('Failed to load public profile:', error);
            return sendResponse(res, 500, {message: 'Server error',});
        }
    }

    // GET OWN REVIEWS
    if(req.method === 'GET' && req.url === '/profile/reviews') {
        // Получаем токен.
        const token =
            req.headers.authorization?.split(' ')[1];
        if(!token) return sendResponse(res, 401, {message: 'Unauthorized',});

        // Получаем ID пользователя из токена.
        let tokenData;
        try {
            tokenData = jwt.verify(token, SECRET);
        } catch {
            return sendResponse(res, 401, {message: 'Invalid token',});
        }

        try {
            // Проверяем, существует ли пользователь.
            const userResult = await pool.query(
                `SELECT id FROM users
                 WHERE id = $1`,

                [tokenData.userId]
            );

            if(userResult.rows.length === 0) return sendResponse(res, 400, { message: 'User not found',});

            // Получаем отзывы пользователя.
            const reviewsResult = await pool.query(
                `SELECT r.id, r.user_id AS "userId", c.name AS company, r.rating, r.review, r.created_at AS date
                 FROM reviews r

                 JOIN companies c
                    ON c.id = r.company_id

                 WHERE r.user_id = $1`,

                [tokenData.userId]
            );

            return sendResponse(res, 200, {
                userId: tokenData.userId,
                reviews: reviewsResult.rows,
            });
        } catch(error) {
            console.error('Failed to load user reviews:', error);
            return sendResponse(res, 500, {message: 'Server error',});
        }
    }

    // UPDATE PROFILE AVATAR
    if(req.method === 'PUT' && req.url === '/profile/avatar') {
        // Получаем токен.
        const token =
            req.headers.authorization?.split(' ')[1];
        if(!token) return sendResponse(res, 401, {message: 'Unauthorized',});

        // Получаем ID пользователя из токена.
        let decodedData;
        try {
            decodedData = jwt.verify(token, SECRET);
        } catch {
            return sendResponse(res, 401, {
                message: 'Invalid token',
            });
        }

        try {
            // Проверяем, существует ли пользователь.
            const userResult = await pool.query(
                `SELECT id FROM users
                 WHERE id = $1`,

                [decodedData.userId]
            );

            if(userResult.rows.length === 0) return sendResponse(res, 404, {message: 'User not found',});
        }
        catch(error) {
            console.error('Failed to find avatar owner:', error);
            return sendResponse(res, 500, {message: 'Server error',});
        }

        // Создаём обработчик multipart/form-data.
        const parser = busboy({
            headers: req.headers,
            limits: {
                files: 1,
                fileSize: 5 * 1024 * 1024,
            },
        });

        let avatarBuffer = null;
        let avatarMimeType = null;
        let avatarTooLarge = false;

        // Получаем файл из FormData.
        parser.on('file', (fieldName, fileStream, fileInfo) => {
                if(fieldName !== 'avatar') {
                    fileStream.resume();
                    return;
                }

                avatarMimeType = fileInfo.mimeType;

                const chunks = [];

                fileStream.on('data', (chunk) => chunks.push(chunk));
                fileStream.on('limit', () => avatarTooLarge = true);
                fileStream.on('end', () => avatarBuffer = Buffer.concat(chunks));
            }
        );

        // Выполняется после получения файла.
        parser.on('close', async () => {
            if(avatarTooLarge) {
                return sendResponse(res, 400, {message: 'The image must be smaller than 5mb',});
            }

            if(!avatarBuffer) {
                return sendResponse(res, 400, {message: 'Avatar file not provided',});
            }

            const extensions = {
                'image/jpeg': '.jpg',
                'image/png': '.png',
                'image/webp': '.webp',
            };

            const extension = extensions[avatarMimeType];
            if(!extension) {
                return sendResponse(res, 400, {message: 'Unsupported img type',});
            }

            try {
                // Создаём папку, если её ещё нет.
                await fs.mkdir(AVATARS_DIR, {recursive: true,});

                // Название файла содержит ID пользователя.
                const fileName = `${decodedData.userId}${extension}`;
                const filePath = path.join(AVATARS_DIR, fileName);

                // Сохраняем сам файл.
                await fs.writeFile(filePath, avatarBuffer);
                const avatarUrl = `/uploads/avatars/${fileName}`;

                // Сохраняем путь к файлу в PostgreSQL.
                const updateResult = await pool.query(
                    `UPDATE users
                     SET avatar_url = $1
                     WHERE id = $2
                     RETURNING avatar_url AS "avatarUrl"`,

                    [avatarUrl, decodedData.userId,]
                );

                return sendResponse(res, 200, {avatarUrl: updateResult.rows[0].avatarUrl,});
            }
            catch(error) {
                console.error('Failed to save avatar:', error);
                return sendResponse(res, 500, {message: 'Failed to save avatar',});
            }
        });

        req.pipe(parser);
        return;
    }

    else if(req.method === "GET" && pathname.startsWith('/uploads/avatars')){
        let fileName = path.basename(pathname);
        console.log(fileName)
        let extension = path.extname(fileName).toLowerCase();

        let extensionTypes = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.webp': 'image/webp'
        }

        const contentType = extensionTypes[extension];
        if(!contentType) {
            return sendResponse(res, 400, {message: "Unsupported img type"});
        }

        return sendStaticFile(res, path.join('uploads', 'avatars', fileName), contentType);
    }
});

(async function start() {
    try {
        server.listen(port, () => {
            console.log(`Server started at port ${port}`)
        })
    }
    catch(error) {
        console.error('Failed to launch the server', error);
        process.exit(1);
    }
})();
