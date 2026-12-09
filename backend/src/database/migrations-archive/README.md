# Archived migrations

These are the original migrations, kept for history. They can't be replayed on an
empty database (some were edited after they had run), so they were squashed into
`../baseline/schema.sql`, which `../migrations/20261209000000-baseline-schema.js`
applies to fresh databases. Sequelize CLI doesn't read this folder.

Add new migrations to `src/database/migrations/` as usual.
