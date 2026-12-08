# Work hub

Your Outlook emails become Microsoft To Do tasks automatically, and this page gives you one-click ChatGPT translation. No extra accounts and no personal cloud.

- **Tasks:** a macro in Outlook Classic reads each new email on your PC. When the email matches your rules, it creates an Outlook task with a due date, a 9 AM reminder and a team label (Sales, Purchasing, Import, BizDev). Outlook tasks sync to **Microsoft To Do** on your phone through your work account.
- **Hub page** (https://ryandid99.github.io/work_hub/): Translate and Email helper open ChatGPT with your text and formal-style instructions filled in, and Tools has your links. The page stores nothing. The code is public, but it holds none of your data.

## Setup (10 minutes)

**1. Paste the macro into Outlook**
1. Open `Outlook macro.txt` (or open the hub → **Tools** → add your client/vendor domains → **Copy my Outlook macro**).
2. In Outlook Classic press **Alt+F11**. On the left, open **Project1 → Microsoft Outlook Objects → ThisOutlookSession**, and paste everything there.
3. Press **Ctrl+S**, close that window and restart Outlook. If it asks about macros, click **Enable Macros**.

If Outlook never asks and nothing happens, go to File → Options → Trust Center → Trust Center Settings → Macro Settings and choose **Notifications for all macros**. If that is greyed out, IT blocks macros and this part can't run.

**2. Test it**
Press **Alt+F8**, choose **ThisOutlookSession.TestWorkHub** and click **Run**. It turns the last 3 days of matching email into tasks and tells you how many. Check them in Outlook (the Tasks icon, bottom left).

**3. Get them on your phone**
Install **Microsoft To Do** and sign in with your work account. The tasks appear under **Tasks**, with reminders.

## How it decides

- **Which emails:** ones from your client/vendor domains, or with a keyword (PO, quote, RFQ, invoice, lead time, 견적, 발주, 납기, 긴급, 요청 and more), or marked high importance. Newsletters and no-reply senders are skipped. With the sent-mail option on, an email you send that asks a question becomes "Waiting on [name]: …", due in 2 working days.
- **Due date:** a date written in the new part of the email (12/15, 12월 15일, Dec 15). Otherwise a word: tomorrow/내일, urgent/ASAP/긴급 → today (marked important), Friday/금요일 → that day, this week/이번 주 → Friday, next week/다음 주 → Monday. Otherwise the next working day.
- **No duplicates:** a reply in a thread that already has an open task doesn't create another one.
- **What it can't do:** it follows rules and doesn't understand the email. Vague timing ("after the holidays") gets the default date, and an email that matches a keyword but needs nothing still becomes a task. Just complete or delete those. If that happens a lot, trim the keywords.

## Changing the rules

Open the hub → **Tools**, edit keywords and domains, then click **Copy my Outlook macro**. In Outlook press Alt+F11, select everything in ThisOutlookSession, paste over it, save and restart Outlook.
