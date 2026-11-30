# Guided example — Sports day results

Open psql on the disposable learner lab. This exercise uses its own example_sports schema. The six runners are fictional.

1. Create the runner and time tables. List every runner’s best time for Gold. Keep the lowest time for a runner with two attempts.

```sql
create schema example_sports;
create table example_sports.ex45_runners (
  id integer primary key, name text not null, house text not null,
  active boolean not null, age_group text not null
);
create table example_sports.ex45_times (
  runner_id integer references example_sports.ex45_runners,
  meet integer not null, seconds numeric(5,2) not null
);
insert into example_sports.ex45_runners values
  (1,'Mina','Gold',true,'Junior'),(2,'Jo','Gold',true,'Junior'),
  (3,'Esi','Gold',true,'Senior'),(4,'Ama','Gold',true,'Senior'),
  (5,'Ali','Gold',false,'Junior'),(6,'Tola','Blue',true,'Senior');
insert into example_sports.ex45_times values
  (1,1,13.30),(1,2,13.00),(2,1,13.00),(3,1,14.00),(5,1,12.90),(6,1,12.30);
select r.name,min(t.seconds) as best
from example_sports.ex45_runners r join example_sports.ex45_times t on t.runner_id=r.id
where r.house='Gold' group by r.id order by best,r.id;
```

2. Ama has registered but has no time. An inner join lost her row. Use the left join and check that she returns with a blank time.

```sql
select r.name,min(t.seconds) as best
from example_sports.ex45_runners r left join example_sports.ex45_times t on t.runner_id=r.id
where r.house='Gold' group by r.id order by best nulls last,r.id;
```

3. Compare three ways to order the active Gold runners who actually ran. Mina and Jo share first place. Check Esi’s result under all three window functions.

```sql
with best as (
  select r.id,r.name,min(t.seconds) as seconds
  from example_sports.ex45_runners r join example_sports.ex45_times t on t.runner_id=r.id
  where r.house='Gold' and r.active group by r.id
)
select name,seconds,rank() over(order by seconds) as shared_place,
       dense_rank() over(order by seconds) as dense_place,
       row_number() over(order by seconds,id) as row_id
from best order by seconds,id;
```

4. Make the report callable by house. The first version lists every member of that house, including an unscored runner.

```sql
create function example_sports.house_results(p_house text)
returns table(name text,best numeric)
language sql stable security invoker as $$
  select r.name,min(t.seconds)
  from example_sports.ex45_runners r left join example_sports.ex45_times t on t.runner_id=r.id
  where r.house=p_house group by r.id order by min(t.seconds) nulls last,r.id
$$;
select * from example_sports.house_results('Gold');
```

5. Restrict house_results to active runners. Try removing one condition at a time. Ali belongs to Gold and is inactive. Tola is active and belongs to Blue.

   **Hint.** Each omitted filter changes a different row.

6. Generate 50,000 fictional times and compare EXPLAIN ANALYZE before and after an index on meet. Run ANALYZE before comparing.

```sql
insert into example_sports.ex45_times
select 1+(n%6),100+n,11.25+(n%100)/100.0
from generate_series(1,50000) n;

analyze example_sports.ex45_times;
explain analyze select * from example_sports.ex45_times where meet=25000;
```

   **Hint.** Try an index on meet, run ANALYZE and repeat the same query. Compare the scan type and the rows visited.

7. Rank original entries inside each age group. Filter to the original meets below 100 before computing best times. Use PARTITION BY and look for a first place in each age group. When finished, remove just the exercise schema with `drop schema example_sports cascade;`.

   **Hint.** Write the best-time query first. Include age_group in its result so the window function can see it.
