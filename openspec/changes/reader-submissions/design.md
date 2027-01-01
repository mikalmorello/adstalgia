## Decisions
- Photos go in Firestore, as bytes in the submission record. It is free, already in use, and private: nobody but
  the owner can read them back.
- The page shrinks each photo to a JPEG under 900,000 bytes, since a record holds 1 MB. This also drops the
  photo's hidden location details.
- There is no CAPTCHA, so the rules limit the pile: each submission must raise a waiting count by one in the same
  write, and 200 is the most that can wait (about 180 MB of the free 1 GB). A script could fill the pile; that
  blocks new submissions until it is cleared, and costs nothing.
- No email address is asked for. Fewer personal details to look after.

## Rejected
- Formspree file uploads: paid plan only.
- Cloudinary unsigned uploads from the page: a stranger's picture would be public at once.
- Firebase Cloud Storage: needs a paid plan.
