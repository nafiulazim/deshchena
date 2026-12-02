# Deshchena (দেশচেনা): how to put it online

Players never sign up. Only you create two free accounts, once. Allow about 20 minutes. No coding.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The game page |
| `game.js` | How the game works (photos, scoring, leaderboard) |
| `facts.js` | All the facts: 64 districts (population and area, 2022 census), 24 history events and the "Did you know?" lines, in Bangla and English. Crowding and division questions are calculated from the same census numbers |
| `config.js` | Where you paste your two Supabase values |
| `supabase-setup.sql` | Creates the leaderboard table |

## Step 1: Create the leaderboard (Supabase)

1. Go to **supabase.com** and sign up (free).
2. Click **New project**. Give it any name (for example `deshchena`), set a database password (save it somewhere), pick the region closest to your players, and click **Create**. Wait a minute or two.
3. In the left menu, open **SQL Editor**, click **New query**.
4. Open `supabase-setup.sql` from this folder, copy everything, paste it in, and click **Run**. You should see "Success".

## Step 2: Connect the game to the leaderboard

1. In Supabase, go to **Project Settings → API** (in some versions: **Connect** or **API Keys**).
2. Copy two things:
   - **Project URL**, which looks like `https://abcdefghijkl.supabase.co`
   - The **anon public** key, a long string of letters
3. Open `config.js` in any text editor (Notepad or TextEdit is fine) and paste them between the quotes:

```js
SUPABASE_URL: "https://abcdefghijkl.supabase.co",
SUPABASE_ANON_KEY: "eyJhbGciOi...your long key..."
```

4. Save the file.

The anon key is meant to be public; the table rules from Step 1 only let visitors read scores and add new ones. Never paste the **service_role** key here.

## Step 3: Put the game online (Netlify)

1. Go to **app.netlify.com/drop**.
2. Sign up (free) if asked.
3. Drag this whole folder onto the page. In a few seconds you get a web address like `random-name-123.netlify.app`.
4. Optional: in **Site configuration → Change site name**, pick something nicer, like `deshchena`.

Open the address on your phone and play a round. After you lose, type a nickname, pick your district and press **Save score**. It should appear on the leaderboard, and your district on the **Districts today** tab. Try the বাংলা/English button too.

## Live player counts

Under the header the game shows **"N playing now · N players so far"**:
- **Playing now** = browsers that had the game open in the last 90 seconds (the game checks in every 30 seconds).
- **Players so far** = every browser that has ever opened the game, counted once.

There's no sign-up, so the game counts **browsers, not people**. The same person on a phone and a laptop counts as two players, and someone who clears their browser data counts again. For a fun counter that's fine; just don't quote it as an exact number of people.

The leaderboard works the same way: each browser appears **once**, with its best score, and the district race adds up each player's best score once, so replaying many times can't inflate a district.

If you already ran an older `supabase-setup.sql`, just run the new one again; it's safe to re-run.

## Keeping it tidy

- **Nicknames:** the game blocks common rude words in English, Banglish and Bangla, and only allows letters (Bangla included), numbers, spaces, `.`, `_` and `-`, up to 12 characters. Some will still slip through. To remove one: Supabase → **Table Editor → scores**, tick the row, delete.
- **Cheating:** a determined person could post a fake score directly. The table caps scores at 300 and only accepts the 64 real district names. If it becomes a problem, ask me for a stronger check.
- **Free limits:** Supabase's free tier pauses a project after a week with no activity. Visit the game or the dashboard now and then, or upgrade if it gets popular.

## Where the numbers come from

- **District population and area:** Bangladesh Population & Housing Census 2022, as tabulated by geo-ref.net (https://geo-ref.net/en/bgd.htm). The 64 districts add up exactly to the census totals: 169,828,914 people and 147,570 km². These population figures are the census numbers adjusted for under-counting, so some districts are a little higher than the "preliminary" numbers you may see quoted.
- **History years:** well-documented dates (Language Movement 1952, Liberation War 1971, Padma Bridge 2022 and so on). Worth a quick read-through by someone local before launch.

## "Better than X% of today's players"

Once the leaderboard is connected, every finished game saves just its score (no name) and the results screen shows how the player did against everyone who played that day. It stays hidden until at least 20 games have been played that day, so early numbers are never misleading. If you set up Supabase before this feature was added, run `supabase-setup.sql` again (it is safe to re-run).

## Adding facts

Open `facts.js`. A history line looks like this:

```js
["Dhaka Metro Rail starts running","ঢাকা মেট্রোরেল চালু","First metro in Bangladesh","দেশের প্রথম মেট্রোরেল",2022,"Dhaka_Metro_Rail","DMTCL"],
```

English name, Bangla name, English detail, Bangla detail, year, the English Wikipedia article for the photo (or `null`), then the **source** shown to players under the fact. Also add a one-sentence fact for it in `HISTORY_FACTS`.

**Rule for new facts:** only add something you can check on an official or recognised source (BBS, Banglapedia, UNESCO, ICC, a government site). If two credible sources disagree, leave it out. Save, then drag the folder onto Netlify again to update.

## About the photos

Each card loads the main photo from the matching English Wikipedia article. The game only shows a photo if it's hosted on Wikimedia Commons with a free licence, and it shows the photographer and licence on the photo with a link to the source, which is what those licences require. Some cards (mostly brands, like Google or Minecraft) have no free photo and show without one.
