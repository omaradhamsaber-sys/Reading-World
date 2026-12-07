READING WORLD — FINAL CANDIDATE
1. Back up C:\xampp\htdocs\reading-world. Copy all files from this folder there.
2. Start Apache and MySQL. Existing database: import upgrade.sql via phpMyAdmin; new database: import schema.sql. No existing data is deleted.
3. Visit http://localhost/reading-world/index.html.
4. Register with your email. To enable admin, in phpMyAdmin select reading_world, SQL, run (replace YOUR_EMAIL):
INSERT IGNORE INTO admins (user_id) SELECT id FROM users WHERE email = 'YOUR_EMAIL';
Reload page. Admin is protected on server; it shows counts and permits review moderation.
5. Test registration, quiz (4 questions), shelf save, review, admin moderation, sign out, reload.
48 curated titles are stored in JS; account, favorites and reviews in MySQL. External search uses Open Library and needs Internet; external records link out and are not saveable or reviewable. Selected local covers load by ISBN; others use designed placeholders. No claim of free full text or actual loan service.
Recommendation = interest 5 + mood 4 + level 3; motivation is not scored.
Team labels represent assigned responsibilities, not evidence of individual authorship.

V3.1 RELEASE CHECKLIST
- Run `node test_catalog.cjs` (optional Node.js) to test the catalog and scoring.
- Additional ISBN edition candidates are used with image fallback. Check actual cover matches online; checksum alone does not verify edition identity.
- Local browser and database integration must be tested on XAMPP. This release has not been end-to-end certified.
- For GitHub, create an empty repository, then run git init, git add ., git commit -m "Reading World V3.1", git branch -M main, git remote add origin YOUR_REPOSITORY_URL, git push -u origin main. Never commit real credentials or database exports. GitHub Pages cannot execute PHP/MySQL.
