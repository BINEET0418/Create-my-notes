# Create-my-notes

Keep daily notes, project decisions and to-dos in a single HTML file. The app saves edits in your browser. You can use it locally without an account, a build step or a database.

[Open My Notes](https://bineet0418.github.io/Create-my-notes/)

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

Notes are stored as plain text inside JSON. Keep an independent backup of anything important. Avoid storing passwords, access tokens or other secrets in notes.

## Optional GitHub sync for your own copy

The original page targets the maintainer's data repository. **Set up your own copy before using Connect cloud.** Keep your notes in a separate private repository so they never enter the public source history.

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
