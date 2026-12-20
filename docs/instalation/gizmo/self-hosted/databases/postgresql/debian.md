---
title: Debian
order: 2
---

PostgreSQL 18 is installed from the official PostgreSQL repository by following the [instructions on the PostgreSQL website](https://www.postgresql.org/download/linux/debian/). Run the commands as a user with `sudo` rights or as `root`.

## Step 1. Add the PostgreSQL repository

```bash
sudo apt install -y postgresql-common
sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh
```

If the script asks for confirmation, press <cmd text="Enter" />.

## Step 2. Install PostgreSQL 18

```bash
sudo apt update
sudo apt install -y postgresql-18
```

## Step 3. Set a password for the postgres user

```bash
sudo -u postgres psql
```

In the console that opens, run the command, replacing `<password>` with your own:

```sql
ALTER USER postgres PASSWORD '<password>';
```

Exit with `\q`.

Check that the service is running:

```bash
sudo systemctl status postgresql
```

## Settings for Gizmo Server

- Database type `DbType` -- `5`.
- Login -- `postgres`, password -- the one you set in step 3.
- Port -- `5432`.

The connection string is in [Connecting Gizmo Server to a database](./../_index.md).

## Connecting from another PC

By default, PostgreSQL accepts only local connections. If Gizmo Server runs on another PC:

1. In `/etc/postgresql/18/main/postgresql.conf`, set:

   ```
   listen_addresses = '*'
   ```

2. At the end of `/etc/postgresql/18/main/pg_hba.conf`, add a line with the Gizmo Server IP address:

   ```
   host    all    all    <Gizmo Server IP>/32    scram-sha-256
   ```

3. Restart PostgreSQL:

   ```bash
   sudo systemctl restart postgresql
   ```

4. Open port `5432` for the Gizmo Server address, see [Ports](./../_index.md#ports).
