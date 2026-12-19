INSERT INTO companies (
    slug,
    name,
    location,
    employees,
    work_format,
    languages,
    avg_interview_time,
    description
)
VALUES
(
    'kedi',
    'Kedi',
    'Turkey, Istanbul',
    '201-2000',
    'Hybrid/Remote',
    'English/Turkish',
    '12 days',
    $$Kedi is a product-driven company building digital tools for modern teams. The visual style of this page follows the same clean pattern as your screenshot: light background, white cards, soft borders, rounded corners, restrained typography, and one clear blue call-to-action.

The page is structured so the user instantly sees the company identity, rating, core facts, and detailed information without visual overload. It works well for platforms with reviews, employer branding, or public company profiles.$$
),
(
    'kopek',
    'Kopek',
    'Turkey, Izmir',
    '101-1000',
    'Remote',
    'English/Turkish',
    '5 days',
    $$Kopek is a product-driven company building digital tools for modern teams. The visual style of this page follows the same clean pattern as your screenshot: light background, white cards, soft borders, rounded corners, restrained typography, and one clear blue call-to-action.

The page is structured so the user instantly sees the company identity, rating, core facts, and detailed information without visual overload. It works well for platforms with reviews, employer branding, or public company profiles.$$
)
ON CONFLICT (name) DO UPDATE SET
    slug = EXCLUDED.slug,
    location = EXCLUDED.location,
    employees = EXCLUDED.employees,
    work_format = EXCLUDED.work_format,
    languages = EXCLUDED.languages,
    avg_interview_time = EXCLUDED.avg_interview_time,
    description = EXCLUDED.description;
