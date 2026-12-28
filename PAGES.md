# Publishing Headunit Hacking

Edit [docs/README.md](docs/README.md). GitHub displays that file directly. The [Pages workflow](.github/workflows/pages.yml) renders the same text with the chapter list, code highlighting and photo captions.

## Local preview

From the repo root with Python 3.12, run the following commands in a virtual environment.

```sh
python -m pip install -r docs/requirements.txt
python -B docs/build.py
```

Open `_site/index.html`. The preview works from disk and links to the skills in this checkout. The live build uses GitHub links and the URL supplied by Pages, including any project path.

## First publication

1. Push this repository to GitHub with `main` as the default branch. Check the commit email before pushing.
2. Under **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. Open **Actions → Publish Headunit Hacking → Run workflow**, select **main** and run it.
4. Open the deployment URL from the run. Check the photo links and the links in the sharing section. Use that URL for social posts and the repo’s **About → Website** field.

For subsequent releases, push the changes and repeat step 3. A push updates files visible on GitHub immediately. Only a manual workflow run updates the Pages site.

## Photos and link previews

Each photo in [the review list](docs/images.sha256) has a caption and a corresponding full-size PNG. If a photo changes, review the new file and its metadata before committing, then update just its SHA-256 entry. The build stops on a mismatch. Keep figure numbers in order.

The live build serves smaller WebP files for the larger photos. Tapping a photo opens the full PNG. The link preview for X, LinkedIn and Facebook uses [the launcher in the car](docs/images/13-liberty.png).

The deployment includes the article, the reviewed PNGs, the WebP files the page references and two files for the [interactive preview](docs/preview/). The build copies only `index.html` and `receiver.js` from that folder. Test the link under the headline, a swipe to Apps and the simulated OBD readings before publishing changes.
