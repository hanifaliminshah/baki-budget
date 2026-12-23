# Baki

**[Open the live Baki app](https://hanifaliminshah.github.io/baki-budget/)**

Baki is a personal budget app for Brunei dollars. It tracks income, everyday spending, grocery trips, bills, loan payments, investments, and savings goals. The dashboard reserves upcoming recurring payments when it calculates how much you have left that month.

## Use on a phone

Open the hosted app in your phone's browser.

- **iPhone** — In Safari, tap **Share → Add to Home Screen**. Enable **Open as Web App** if Safari shows the option.
- **Android** — In Chrome, open the browser menu and tap **Install app** or **Add to Home screen**.

Use **Home**, **Income**, **Expenses**, and **Bills** in the phone navigation. Under **More → Settings**, you can rename your accounts and switch between one-account and two-account mode. The app can reopen offline after it loads successfully online and finishes caching its files.

## Move a budget between devices

Baki stores your data in the copy of the app you use on your device. On your old device or in the original HTML version, open **Backup & restore → Download backup**. Move the downloaded file to your other device, then open **Backup & restore** there and select the file to review the restore. Restoring replaces the budget in that copy.

## Develop locally

Serve the project directory over HTTP. No build step or dependencies are required.

```sh
python3 -m http.server 8080
```

Open [localhost:8080](http://localhost:8080/). The service worker also runs on localhost for offline testing.

The app can be hosted at the root of a GitHub Pages site or under its project subpath. For branch-based Pages deployment, select **main** and **/ (root)** under **Settings → Pages**.
