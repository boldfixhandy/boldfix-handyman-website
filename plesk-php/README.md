# Plesk PHP SMTP Fallback (Use ONLY if Node.js is NOT available)

This folder is kept **outside** `dist/` so it never exposes secrets or interferes with Node.js hosting.

## Setup Steps

1. **Create a private config outside `httpdocs`** (for example `/var/www/vhosts/boldfix.et/private/boldfix-smtp-config.php`):
   - Copy `config.example.php` to that private path.
   - Fill in your SMTP host, port (`465` for `ssl` or `587` for `tls`), username, password (or Gmail App Password), `mail_from`, and `mail_to`.
   - Set file permissions to `600` (readable only by your Plesk system user).
   - Never upload credentials inside `httpdocs`.

2. **Upload the handler**:
   - Upload `api/form-handler.php` to `httpdocs/api/form-handler.php`.

3. **Update `httpdocs/.htaccess`**:
   Replace the line:
   ```apache
   RewriteRule ^api/ - [R=404,L]
   ```
   with:
   ```apache
   RewriteRule ^api/(contact|enquiries)/?$ /api/form-handler.php?type=$1 [L,QSA]
   RewriteRule ^api/ - [R=404,L]
   ```

4. **Test**:
   - Submit the Contact form and Booking form on `https://boldfix.et/`.
   - Confirm email arrives at `mail_to`.
   - Note: PHP mode sends notifications by email only; it does **not** run a PostgreSQL database, customer login, `/portal/`, or `/admin/`. Those require Node.js + PostgreSQL.
