# Guided example — Cache a library catalogue

Use psql on the marked practice database. Work in one session to retain the temporary table. Ten thousand fictional books are a case assumption for this measurement.

1. Create the fixture and measure one title lookup. Keep the plan and returned row.

```sql
create temporary table library_books (
  id integer primary key, title text not null, edition integer not null, stock integer not null
);
insert into library_books
select n,'Book '||n,1,n%20 from generate_series(1,10000) n;
analyze library_books;
explain (analyze,buffers) select id,title,edition from library_books where title='Book 431';
select id,title,edition from library_books where title='Book 431';
```

2. Within a transaction, add a matching index, measure the same lookup and compare its result. Roll back the index after recording the plan.

```sql
begin;
create index library_books_title on library_books(title);
analyze library_books;
explain (analyze,buffers) select id,title,edition from library_books where title='Book 431';
select id,title,edition from library_books where title='Book 431';
rollback;
```

The measured example returned Book 431, edition 1 in both runs. PostgreSQL chose a sequential scan first and an index scan second.

3. Change that book to edition 2. Decide which cache key belongs to each edition. Verify the new edition from the temporary table.

   **Hint.** The current edition and the saved first edition answer different questions.

4. Compare a frozen edition with current stock. Set current stock to zero. Decide which cache key could still use the saved edition and which must refresh.

   **Hint.** Include book ID and edition for a frozen copy. Stock belongs to a separate changing read.
