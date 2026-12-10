# Teacher account (Alice Grayson)

A teacher gets a floating "Teacher feedback" button on every page. Notes go to `teacherFeedback/` in Firestore, with the page, the lesson (if any) and the text. Learners never see the button and cannot write to `teacherFeedback/`, because `firestore.rules` checks a role document that only the admin can write.

## B3x: give Alice the teacher role (once)

1. Ask Alice to sign in to the app once, with the account she will use (Google or email and password).
2. Open the Firebase console at https://console.firebase.google.com and choose the project `sports-massage-f5089`.
3. Click **Authentication** in the left menu, then the **Users** tab.
4. Find Alice's row. Copy the long code in the **User UID** column.
5. Click **Firestore Database** in the left menu, then **Data**.
6. Click **Start collection**. Type `roles` as the Collection ID, then click **Next**.
7. Type Alice's UID in **Document ID**.
8. Click **Add field**. Type `teacher` as the field name, choose **boolean**, and set the value to **true**.
9. Click **Save**.

Success: Alice reloads the app and sees **Teacher feedback** in the bottom-right corner. Removing the role: open the `roles` document and delete the `teacher` field, or delete the document.

## B3x: publish the rules (once, after merge)

1. In the Firebase console, click **Firestore Database**, then the **Rules** tab.
2. Replace the text with the contents of `firestore.rules` from `main`.
3. Click **Publish**.

Success: the Rules tab shows the new publish time. Check it with a test note from Alice's account.

## Notes
- No custom claims or admin scripts are needed.
- The admin email stays in the Firebase console rules only, never in git.

## B3x: give your own account the role too
Repeat the steps above with your own User UID (from Authentication > Users, your row). Then open **Settings** in the app. Under **Teacher**, the **View in teacher mode** switch turns the button on or off on that device. Alice has the same switch once her role is set.
