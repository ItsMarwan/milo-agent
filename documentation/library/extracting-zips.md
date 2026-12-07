# Opening the encrypted zip

Paid zips use **AES-256**. **Windows Explorer and the macOS Archive Utility do not support it**: they fail or extract wrongly. Don't double-click.

## Windows
1. Install **7-Zip** (https://www.7-zip.org/download.html; WinRAR also works).
2. Right-click the `.zip` > **7-Zip** > **Extract Here** (Windows 11: **Show more options** first).
3. Paste the password from your Library > **OK**. WinRAR: right-click > **Extract Here**.

## macOS
1. Install **Keka** (https://www.keka.io/) or **The Unarchiver**.
2. Drag the zip onto the app (or right-click > **Open With**).
3. Paste the password.

## Linux
`sudo apt install p7zip-full` then `7z x yourfile.zip` and enter the password. Plain `unzip` does **not** support AES. Other distros: install `p7zip`/`7zip`.

## Phones and tablets
Usually can't open AES-256 zips. Extract on a computer.

## Wrong password / can't open
* Use the **copy icon** in the Library, don't type it (O vs 0, l vs 1; watch for stray spaces when pasting).
* The download may be incomplete: generate a new link and download again.
* Bundles: the outer zip uses the card password; zips **inside** need none. `README.txt` lists contents.
* Free permanently-free items have **no password**.
* Can't find the file: browser downloads list (Ctrl+J) or Downloads folder.
