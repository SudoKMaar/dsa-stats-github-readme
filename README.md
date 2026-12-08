# DSA Stats

DSA Stats makes a stats card for your GitHub profile README from your public [Codolio](https://codolio.com) profile. The card is an SVG image with three numbers: questions solved, contests participated and awards.

Site: [dsastats.vercel.app](https://dsastats.vercel.app)

![DSA Stats card](https://raw.githubusercontent.com/SudoKMaar/SudoKMaar/dsaStats/dsa-stats.svg)

DSA Stats is free, open source and has no sign-up. It is not affiliated with Codolio.

## What the card shows

| Number | How it is counted |
| --- | --- |
| Total Questions Solved | Added up across every platform you have linked on Codolio, such as LeetCode, GeeksforGeeks, Codeforces, CodeChef, HackerRank, InterviewBit and AtCoder |
| Total Contests Participated | Contests on LeetCode, CodeChef, Codeforces, GeeksforGeeks, AtCoder, CodeStudio and HackerEarth |
| Awards | The badges Codolio lists for your linked platforms |

The numbers come from the Codolio API. If the API does not answer, the site reads the same numbers off your Codolio profile page instead. An unknown username returns HTTP 404 and no card; if Codolio cannot be reached, the card URL returns HTTP 502.

## Add the card to your README

The card URL is:

```text
https://dsastats.vercel.app/api/codolio/{your codolio username}
```

You can enter your username on the [home page](https://dsastats.vercel.app), pick a theme and copy the Markdown from there, or follow one of the two options below.

### Option 1: link the card directly

Put this line in your README:

```markdown
![DSA Stats](https://dsastats.vercel.app/api/codolio/{your codolio username})
```

The card is built from your current Codolio numbers every time the URL is requested, which takes a few seconds.

### Option 2: refresh a saved copy with GitHub Actions

A workflow fetches the card and saves it as `dsa-stats.svg` on a branch named `dsaStats` in your profile repository, so your README loads a file from GitHub instead of waiting on the site.

1. In your profile repository (`{github username}/{github username}`), create `.github/workflows/dsaStats.yml` with the workflow from the [home page](https://dsastats.vercel.app). The same YAML is in [`lib/github-action-markdown-code.ts`](lib/github-action-markdown-code.ts).
2. Replace `{your codolio username}` in the workflow with your Codolio username and commit the file to `main`. That commit starts the first run.
3. After that the workflow runs every day at 00:27 UTC (GitHub can start scheduled runs late), on every push to `main` and whenever you run it by hand from the Actions tab.
4. Put this line in your README:

   ```markdown
   ![DSA Stats](https://raw.githubusercontent.com/{github username}/{github username}/dsaStats/dsa-stats.svg)
   ```

The [usage guide](https://dsastats.vercel.app/usage) walks through the same steps.

## Themes and colors

Add `?theme=` to the card URL with one of eight themes: `default`, `dark`, `light`, `blue`, `red`, `pastel`, `neon` or `sunset`. An unknown name falls back to `default`.

Each of the six card colors can be set on its own: `primary`, `secondary`, `tertiary`, `quaternary`, `quinary` and `text`. A value can be a hex color (write `#` as `%23`), a color name, `rgb()` or `hsl()`. Any other value is ignored and the theme color is used.

```text
https://dsastats.vercel.app/api/codolio/{your codolio username}?theme=dark&text=%23ffcc00
```

The color pickers on the home page build this URL for you.

## Run it locally

You need Node.js 26.x and npm.

```bash
git clone https://github.com/SudoKMaar/dsa-stats-github-readme.git
cd dsa-stats-github-readme
npm install
cp .env.example .env.local
```

Fill in `.env.local` (it is ignored by git, so your keys stay out of commits):

| Variable | What it is for |
| --- | --- |
| `NEXT_PUBLIC_URL` | The address the site runs on, for example `http://localhost:3000`. It is used in card links, canonical URLs and the sitemap. |
| `RESEND_API_KEY` | A [Resend](https://resend.com) API key, used by the contact form to send email. `npm run build` stops with "Missing API key" when it is empty; any placeholder, such as `re_123`, is enough to build. |
| `EMAIL` | The address the contact form sends messages to. |

Then start the development server and open `http://localhost:3000`:

```bash
npm run dev
```

`npm run lint` and `npm run build` should both pass before you open a pull request.

## Contributing

Bug reports and pull requests are welcome. For anything bigger than a fix, please open an issue first so the change can be agreed on before you write it.

## Acknowledgements

- Pranjal Pratap Singh, whose project inspired this one.
- Codolio, for putting the stats from each coding platform in one public profile.

## License

GPL-3.0. See [LICENSE](LICENSE).

## Contact

Abhishek Kumar: [LinkedIn](https://www.linkedin.com/in/AbhishekKMaar), [website](https://KMaar.vercel.app) or the [contact form](https://dsastats.vercel.app/contact).
