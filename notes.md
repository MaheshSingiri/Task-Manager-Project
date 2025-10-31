# Notes / Design Decisions

- Database: SQLite (better-sqlite3) chosen for simplicity and portability in a time-limited assessment.
- Schema: Single tasks table with constraints for priority and status to keep data clean.
- Insights: Rule-based summary computed in the backend using simple aggregates (counts, due-soon window).
- Improvements: add migrations, pagination, auth (JWT), multi-user support, and better UI/UX.
