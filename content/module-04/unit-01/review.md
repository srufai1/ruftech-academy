# Review and mastery check

## Review checklist

- [ ] Each schema change has its own versioned file and commit.
- [ ] My lab has the marker and every public table has RLS enabled.
- [ ] I tried a duplicate admission number, an impossible term and a missing foreign key.
- [ ] My two replay records describe what I actually saw.
- [ ] I checked Git history without exposing the contents of my private configuration.

## Compare with GPIS

Count the migrations under supabase/migrations in the read-only school source. Open the first and the latest. What do they tell you about how the schema grew? Find the student table and read D-19. Where should a class move be recorded? Read GPIS AGENTS.md, security rules 3–5. Which controls distinguish your marked practice database from a real school database?

## Mastery check

1. Write a table with an identity key, unique text, a checked status and a foreign key from memory.
2. Explain to a school administrator why validating the form alone cannot protect the register.
3. In your disposable lab, add a column through a new migration and inspect it with psql.
4. Explain what disappears on a reset and which files rebuild what comes back.

## Reflection

Which constraint caught a mistake that a form could have missed? Describe the exact input and the database’s response without including private data.
