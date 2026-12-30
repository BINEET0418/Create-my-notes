# Create-my-notes

Keep daily notes, project files and to-dos in a single-page notebook. Sign in on your phone and laptop with the same cloud username and password. Browser profiles are still available for local use.

[Open My Notes](https://bineet0418.github.io/Create-my-notes/)

## Cloud login and your existing notes

- Choose **Sign up** on the cloud login screen. Choose a username and a unique password, then review the admin access notice. Managed accounts share the contents of their notebooks and files with the site administrator. Do not use these accounts for secrets.
- Sign in on other devices with the same cloud credentials. Wait for **Cloud saved** before switching devices. Refreshes run when you return to the tab and periodically while the editor is closed.
- **Already have a browser profile?** In the browser that holds the original, sign up for a new cloud account. Before adding anything, select **Import browser notes** in the sidebar, enter the local username and password and confirm. The site copies the notebook with its tasks, dates and attachments. This only works with an empty cloud notebook. The local copy is preserved and stays separate.
- Choose **Use a profile on this browser** to open the original local profile or restore a backup. No local notebook uploads automatically. Guest notes can be copied during signup.
- [Site admin](https://bineet0418.github.io/Create-my-notes/#admin) requires a separate admin email and password that the project owner sets up. A regular cloud user cannot become admin through signup. The admin sees managed accounts across devices and can issue single-use password reset codes. The admin cannot see users’ existing passwords. No code can open an older unenrolled local notebook.

## Local profiles and backups

- **Sign up** with a username and a unique password of at least eight characters. Each local profile has a separate encrypted notebook and attachments. Sign in again after a refresh. Use **Log out** in the sidebar when finished.
- **Open existing guest notebook** opens notes from older versions on this browser. Guest notes are shared by anyone with access to this browser profile. At signup, you can choose to move the guest notebook to your encrypted profile. Confirm this only if you own it. The original local guest copy is removed after the new copy is saved. This does not change previous GitHub backups.
- **Download backup** saves an encrypted `.mynotes` file with your notes and attachments. Choose **Restore encrypted backup** on another browser's login screen, select the file and enter the original username and password. Restore creates a new local profile without overwriting existing ones. It is a snapshot. Later edits stay separate.
- **Keep your password and a current backup.** Only previously enrolled profiles can reset passwords. Clearing browser data can permanently erase local notes and the local administrator account. A local profile only works in the same browser until you transfer a backup. The optional hosted account setup is described below.

## Local admin and password recovery

[Open the local admin page](https://bineet0418.github.io/Create-my-notes/#local-admin) or choose **Local admin** in browser profile mode.

1. Set up your admin username and a unique password of at least 12 characters **on a trusted browser**. The first person to do this becomes the administrator of that browser profile only. There is no default password or master reset. Save these credentials securely.
2. New users in this browser must agree to admin access at signup. Existing profiles remain private until the owner logs in, selects **Enable admin recovery** in the sidebar and confirms their current password. A forgotten password from before enrollment cannot be recovered. Guest notes are separate.
3. Choose a managed username to browse sections, search notes, read project descriptions, check individual task dates or download attachments. The notebook view is read-only. Treat attachments as untrusted files. Log out when finished. The page also locks after 10 minutes of inactivity.
4. Verify who is requesting recovery. Choose **Issue reset code**, confirm and send the code privately. It expires after 15 minutes and replaces any previous code. On the normal login screen, the user selects **Reset password**, enters the username, code and a new password twice, then logs in again. For a local profile, do this in the same browser. The admin never sees the original password.

**What enrollment means.** An administrator can read all your current and future notes and files and can take control of your account through a reset. Only enroll with someone you trust. Local admin access uses a separate encrypted private key. The browser stores a copy of the notebook key encrypted for that admin. Clearing site data removes this local setup. Backups require the password in use when they were downloaded. Restoring a backup creates a separate private profile. Enroll it again if needed.

## Projects and sections

- Choose **Projects → New note** and add a project title, description and working notes. **Attach files** accepts multiple PDFs and other file types of up to 20 MB each, subject to browser storage. Click the filename to download or the × to remove it. Search covers titles, descriptions, notes and filenames.
- Use the trash button beside a custom section to remove it. The confirmation explains how many notes will move to **Daily Notes**. The notes keep their attachments. **Daily Notes**, **Projects**, **To-Do** and **Jobs** are protected.
- In guest mode, attachments stay in this browser. Optional legacy GitHub sync covers note text and attachment metadata only. Use a profile and an encrypted backup to transfer files.

## Cybersecurity jobs

Open [Jobs](https://bineet0418.github.io/Create-my-notes/#jobs) after signing in or choose **Jobs** in the sidebar. On a phone, tap the menu at the top left.

- **Open** lists verified government cybersecurity vacancies by deadline. **Refresh** loads the latest published check. Confirm the exact cutoff with the employer.
- **Save job** copies a snapshot into your current notebook. You can add notes and change the application status. Saving never applies for a job. The notebook's existing sync and administrator access rules apply.
- **My notes** keeps saved roles and manually added job notes available after deadlines pass. Use **New note** or **+** to add a job yourself. A saved copy keeps its original details, so check the current listing for extensions.
- **Notices** includes results, restricted recruitment and closed roles. **Sources** links to official recruitment pages.

The public feed is `jobs.json`. Keep private information out of this file. Use stable IDs, ISO dates in India, a per-item `checked` date and official HTTPS links. Set `status` to `open` only for verified listings with a deadline and application link. For a known cutoff, add `closesAt` with a +05:30 offset on the deadline date. Otherwise the card moves to Notices at the end of the day in India. Use `notice` for results, restricted routes or uncertain windows and `closed` for withdrawn or closed listings. Set `asOf` to the actual review date.

## Using the notebook

- Select **New note** or press **N**. On a phone, tap the purple **+**. Edits save as you type. Use **Done** to return to your notes.
- **Quick start** includes a blank note, daily journal, task list and meeting notes. Click the heading to collapse it. Select **Task list** or choose the **To-Do** section in any note to open a checklist.
- Use the sidebar to browse sections, favorites and completed notes. On smaller screens, open the menu at the top left. Use the **+** beside **Sections** to add a section. Change a note’s section in the editor.
- Search across sections with **Ctrl K** or **⌘ K**. Press **Esc** to close the editor or clear search. The moon or sun switches themes. The browser remembers your theme, layout and sorting choices.

## Tracking a to-do

- Use **To-Do → New note**, name the list and type one task per line. Press **Enter**, select **Add task**, or paste several lines. Empty rows do not count towards progress.
- Check a task in the editor or on its note card. Each checked task shows its completion date. The progress bar shows how many tasks you have finished. Open the note to see the full list.
- Finish every task to put the list in **Completed** automatically. The list records its own completion date. **Done** just closes the editor.
- Uncheck a task or add a new unfinished task to reopen the list. Other tasks keep their dates. When you finish the list again, it records the new completion date.
- Existing text in **To-Do** appears as separate rows. Previously completed tasks without a recorded date show **Completed** until you uncheck and complete them again.

## Run locally

Before using your own copy, replace the hosted configuration in `index.html` with `const service = null;` for local use or configure your own project. The published project only accepts managed-account requests from its own origin. Clone the project and serve it with Python 3.

```sh
git clone https://github.com/BINEET0418/Create-my-notes.git
cd Create-my-notes
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -m http.server 8000 --bind 127.0.0.1` for the last command. Open [the local site](http://127.0.0.1:8000/) and leave the terminal running. Press Ctrl+C to stop the server.

1. Choose **Projects** and click **New note**. Set the title to *Release checklist* and type a few lines.
2. Select **Completed**, click **Done** and refresh the page. Return to **Projects** to see the saved note.
3. Switch to **Daily Notes** and search for *checklist*. Search covers titles and text across every section. Clear the search to return to the selected section.

To remove a note, open it, click the trash icon and confirm.

## Where your notes live

Local notes stay in this browser profile at the same site address. Changing the hostname, port or browser can make the notebook appear empty. Check the original address first. Clearing site data or closing a private browsing session can erase the local copy.

Guest notes use plain JSON in local storage. A local profile uses IndexedDB and Web Crypto with PBKDF2-HMAC-SHA256 and AES-GCM. Usernames are visible to the browser. Encryption depends on your password and the scripts running on this origin. Do not use a shared or untrusted device for confidential information. Avoid storing passwords, tokens or other secrets in notes.

## Self-hosting managed accounts

Use a new, dedicated Supabase project. Use the free tier only within your quotas. Review rate limits, abuse protection and backups before making signup widely available. Username-only registration maps each name to a synthetic address at `profiles.invalid`, so this project cannot depend on verified email addresses for authorization.

1. Apply the three migrations under [supabase/migrations](supabase/migrations) in filename order. They create owner-only notebook policies, private file storage, reset and audit tables, and a server-only wrapping key in Supabase Vault. Restrict project access and back up the database and key securely. Losing or replacing the key can make existing notebooks unreadable.
2. In Supabase Authentication, create and auto-confirm a separate admin user with an email you control and a unique password. Verify the user ID against that exact account. In the SQL editor run `insert into notes_private.site_owner (owner_id) values ('YOUR_ADMIN_USER_UUID');` once, substituting the UUID. This grants access to all managed notebooks and account recovery. Neither the first signup nor a matching email grants access.
3. Enable password signups and turn off email confirmation for this dedicated application's username-only accounts. Never rely on self-reported email or metadata for administrator permissions.
4. Deploy [notes-admin](supabase/functions/notes-admin/index.ts) with `supabase functions deploy notes-admin --no-verify-jwt --project-ref YOUR_PROJECT_REF`. Set the Edge environment variable `NOTES_ORIGIN` to your frontend origin without a path or trailing slash. The function uses the platform-provided API keys. Keep private keys out of the client and the repository. The status endpoint reports readiness only. Password resets require a short-lived single-use ticket. All other requests require a verified Auth user and administrator operations require a matching UUID.
5. Update `service` in [index.html](index.html) with your project URL, public browser publishable key and `managed: true`. Verify signup, a second device, file downloads, ordinary user isolation and password resets with fictional data. Monitor `notes_admin_events` for admin activity. These events record attempts and can precede a failed operation.

The service and designated admin can access managed data. A reset keeps the same notebook key and changes login credentials. Previous downloads and backups remain separate. If a reset fails after consuming a code, request a fresh code. Server access cannot recover a previously locked local notebook.

## Optional GitHub sync for your own copy

Guest mode supports the original single-user GitHub connection. The original page targets the maintainer's data repository. **Set up your own copy before using Connect cloud.** Keep your notes in a separate private repository so they never enter the public source history.

1. Create a private GitHub repository for data and initialize it with a README. Leave `notes.json` absent on the first run.
2. In your local copy of [index.html](index.html), find the URL that ends in `/contents/notes.json`. Replace it with the following URL, substituting your GitHub username and private repository name.

   ```text
   https://api.github.com/repos/OWNER/PRIVATE_REPOSITORY/contents/notes.json
   ```

   Update the repository name in the Connect cloud dialog to match. Reload your local page.
3. Create a short-lived [fine-grained GitHub token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) for **only** that private repository. Set **Contents** to **Read and write**. Leave other optional permissions off.
4. Use **Connect cloud** on your trusted local copy. Enter the token in the dialog. Never put it in source code, a URL, a note or an issue. The app keeps it in memory until you disconnect, reload or close the page.
5. Test with a sample note. Wait for **Cloud saved** after an edit and confirm that `notes.json` appears in your private repository. Reconnect after reloading the page.

### Avoid losing edits

- If the remote file already exists, loading it replaces your local notebook. Choose **Cancel** if you need to save a local copy first.
- Sync saves the entire notebook. Edit on one device at a time. If a save fails, copy your latest text somewhere safe before reconnecting. The app does not merge competing changes.
- Git history can retain old versions, including text you later delete. Only use a dedicated private repository.

## Contributing

When reporting a problem, include your browser, whether you used local storage or sync, and steps to reproduce it with fictional notes. Leave out tokens and personal content. For a change to editing or storage, try the three checks above before opening a pull request.

## License

[MIT](LICENSE)
