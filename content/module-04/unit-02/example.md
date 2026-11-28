# Guided example — Room bookings

Use psql on the disposable learner lab. This activity owns example_rooms. Inspect the name before starting if it already exists.

1. Create rooms and bookings. Start with two rooms and three bookings.

```sql
create schema example_rooms;
create table example_rooms.rooms(id integer primary key, name text not null);
create table example_rooms.bookings(
 id integer primary key, room_id integer not null references example_rooms.rooms,
 booked_from date not null, booked_to date not null, check(booked_to>=booked_from)
);
insert into example_rooms.rooms values(1,'East'),(2,'West');
insert into example_rooms.bookings values
 (1,1,'2026-11-01','2026-11-03'),(2,1,'2026-11-06','2026-11-08'),(3,2,'2026-11-04','2026-11-04');
```

2. Which room is free on 2 November? Run the left join. The result is West. The date condition belongs in the join so unmatched rooms survive.

```sql
select r.name from example_rooms.rooms r left join example_rooms.bookings b
 on b.room_id=r.id and date '2026-11-02' between b.booked_from and b.booked_to
 where b.id is null order by r.name;
```

3. Try another East booking. The original constraints accept it. Inspect 3 November and record the two booking IDs.

```sql
insert into example_rooms.bookings values(4,1,'2026-11-03','2026-11-05');
select id from example_rooms.bookings where room_id=1
 and date '2026-11-03' between booked_from and booked_to order by id;
```

4. Remove that specific bad fixture row. Install the range comparison support and add the exclusion constraint. Repeat the insert. PostgreSQL now reports a conflicting key for room_period.

```sql
delete from example_rooms.bookings where id=4;
create extension if not exists btree_gist;
alter table example_rooms.bookings add constraint room_period exclude using gist
 (room_id with =, daterange(booked_from,booked_to,'[]') with &&);
insert into example_rooms.bookings values(4,1,'2026-11-03','2026-11-05');
```

5. Write move_booking(p_booking,p_new_from,p_new_to). Move booking 1 onto the dates of booking 2. Check that the failed move leaves its original dates.

   **Hint.** The same constraint can validate an UPDATE and an INSERT.

6. Add nullable cancelled_on. Let only uncancelled bookings participate in the exclusion constraint. Cancel booking 1 and book its dates again.

   **Hint.** A partial constraint can include WHERE (cancelled_on is null).

7. Open two psql sessions against the same disposable database. Try booking the same free dates in both. Use different booking IDs. Inspect the later error and count the surviving rows.

   **Hint.** In the first session run BEGIN and insert. In the second issue the conflicting insert. Then commit the first session. Compare both terminal results. After recording them, remove only your example schema with `drop schema example_rooms cascade;`.
