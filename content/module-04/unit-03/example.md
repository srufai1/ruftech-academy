# Guided example — A science fair

Use the dedicated learner lab in psql. The exercise uses a new example_fair schema. Check its name before creating any objects.

1. Each project can receive marks on three criteria. Create one entry header and one row per criterion. Examine the composite primary key and both range checks.

```sql
create schema example_fair;
create table example_fair.entries(id int primary key,pupil text not null,project text not null);
create table example_fair.entry_marks(
 entry_id int references example_fair.entries,criterion text,max_points numeric not null check(max_points>0),
 points numeric,withdrawn boolean not null default false,primary key(entry_id,criterion),
 check(points between 0 and max_points)
);
```

2. Add a rain-gauge project. Leave its Evidence criterion unjudged.

```sql
insert into example_fair.entries values(1,'Practice pupil','Rain gauge');
insert into example_fair.entry_marks(entry_id,criterion,max_points,points) values
 (1,'Question',10,8),(1,'Method',15,12),(1,'Evidence',20,null);
```

3. Predict both outputs, then run the query. The observed sum is 20. The expression that adds NULL is null.

```sql
select sum(points) as observed_sum,5+null::int as arithmetic_sum from example_fair.entry_marks;
```

4. Build a view for the three-criterion final. Inspect entry 1. Its total should still be empty.

```sql
create view example_fair.entry_totals with(security_invoker=true) as
 select e.id,case when count(m.points)=3 then sum(m.points) end as total
 from example_fair.entries e left join example_fair.entry_marks m on m.entry_id=e.id group by e.id;
select id,total from example_fair.entry_totals;
```

5. Add a new entry with an Evidence maximum of 25. Compare the two entries. The first Evidence maximum remains 20.

   **Hint.** Add a new row and read both maximum values in entry order.

6. Count the written criteria with missing points using FILTER. Display that number as still_to_judge. Explain separately how you would count an expected criterion with no row at all.

   **Hint.** COUNT(*) can count a row even when points is null.

7. Refuse withdrawn=true together with non-null points. Try withdrawing the scored Method row, then confirm its original value remains. When finished, remove only the exercise schema with `drop schema example_fair cascade;`.

   **Hint.** The failure should name your new CHECK.
