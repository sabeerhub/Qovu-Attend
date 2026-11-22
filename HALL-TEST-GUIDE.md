# Qovu — Hall re-test guide (v0.16.0, Refused tries)

Plain-words checklist for the test Mustapha set for today (2026-11-18).
He paused Qovu at ~00:35 WAT on 2026-11-18 saying "we will continue tomorrow".
v0.16.0 is live: the refused-tries log is on (migration run + submit check redeployed
on 2026-11-18 ~00:26 WAT). What is new this time: a blocked try now leaves a
record the lecturer can see. Before, the block worked but was invisible.

You need: your phone (lecturer) + a second phone (student), both in the hall.

## Steps

1. **Fresh session.** On your phone, open qovu.vercel.app, go to My Lecture Plan
   and start a session for today — or create a new session. Use a fresh one:
   only sessions started after the location check was added carry a hall anchor.
2. **Activate in the hall.** Stand in the hall and tap Activate. This saves
   the hall spot. Count the real people in the hall and type that number in.
3. **Show the QR.** Open the big QR on your phone / projector. Note the
   6-digit passcode beside it (for a phone with no camera).
4. **First submit (second phone).** On the second phone, scan the QR (or type
   the passcode), enter a reg number that is on the class list, allow location,
   take the live selfie, submit. It should say it worked.
5. **Second submit, same number (second phone).** Submit again with the SAME
   reg number. It should be refused — "already submitted".
6. **Check the dashboard (your phone).** Open the session. You should see:
   - the first submit in the attendance list (counts once only), and
   - the second try in the new **Refused tries** section, with the number,
     the reason in plain words ("Already submitted") and the time.
   A refused try is never counted as attendance.

## What to tell Kavi after

- Did step 4 work, and did step 5 refuse?
- Did the refused try show up in Refused tries? Yes / No.
- Anything else odd (location, selfie, QR)?

If the refused try does NOT show up, say so — that is the one thing this
test is proving. Do not re-run the migration; it was already run.
