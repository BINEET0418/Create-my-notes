# Create-my-notes

Keep daily notes, project files and to-dos in a single-page notebook. The default browser profiles work without a server or build step.

[Open My Notes](https://bineet0418.github.io/Create-my-notes/)

## Sign in and find your existing notes

- **Sign up** with a username and a unique password of at least eight characters. Each local profile has a separate encrypted notebook and attachments. Sign in again after a refresh. Use **Log out** in the sidebar when finished.
- **Open existing guest notebook** opens notes from older versions on this browser. Guest notes are shared by anyone with access to this browser profile. At signup, you can choose to move the guest notebook to your encrypted profile. Confirm this only if you own it. The original local guest copy is removed after the new copy is saved. This does not change previous GitHub backups.
- **Download backup** saves an encrypted `.mynotes` file with your notes and attachments. Choose **Restore encrypted backup** on another browser's login screen, select the file and enter the original username and password. Restore creates a new local profile without overwriting existing ones. It is a snapshot. Later edits stay separate.
- **Keep your password and a current backup.** There is no password reset and no recovery if local browser data is cleared without a backup. A local profile only works in the same browser until you transfer a backup. The optional hosted account setup is described below.

## Projects and sections

- Choose **Projects → New note** and add a project title, description and working notes. **Attach files** accepts multiple PDFs and other file types of up to 20 MB each, subject to browser storage. Click the filename to download or the × to remove it. Search covers titles, descriptions, notes and filenames.
- Use the trash button beside a custom section to remove it. The confirmation explains how many notes will move to **Daily Notes**. The notes keep their attachments. **Daily Notes**, **Projects** and **To-Do** are protected.
- In guest mode, attachments stay in this browser. Optional legacy GitHub sync covers note text and attachment metadata only. Use a profile and an encrypted backup to transfer files.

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

Clone the project and serve it with Python 3.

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

## Optional multi-device accounts

The default page has no configured account server. The optional client uses Supabase Auth, an encrypted notebook per user, a private file bucket and revision checks for conflicting saves. **Only activate this on your own dedicated project.** Account signup is public when enabled, so review quotas and rate limits before sharing the address.

1. In a dedicated Supabase project, enable password signup without email confirmation. This client maps usernames to synthetic identifiers under `profiles.invalid`. No email is collected or deliverable. Keep any unrelated apps on a separate project with their own authentication policies.
2. Run [the migration](supabase/migrations/202612270001_notebooks.sql) once. Review the owner-only policies for both notebook rows and storage objects. Make sure this new bucket is private and that no other policy shares its contents.
3. Replace `const service = null;` with an object containing `url` (your HTTPS project URL without trailing slash) and `publishableKey` (the public browser key only). Keep administrator keys and database credentials out of source control.
4. Before enabling for others, sign in as a test account from two browsers, upload a sample file and verify the other browser can open it. Verify a second account cannot read or update the first account's notebook or files.
5. Hosted accounts refresh on focus and periodically while the editor is closed. Finish edits on one device and wait for **Cloud saved** before switching. A conflict pauses saving rather than replacing newer edits. Copy pending edits before reloading.

Local profiles remain separate from hosted accounts. Backup restoration always uses local profiles. Use the browser-profile option to reach your earlier local notebooks when hosted accounts are enabled.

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
