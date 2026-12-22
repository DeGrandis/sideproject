# headelf.degrand.is

Head Elf, a browser game for computers and phones. Static files served by nginx; players' saves stay in their own browser.

The game is closed source: neither its source nor its build is in this repo. Each build is a tag, `web-v<number>`, in the
private repo `DeGrandis/head-elf`. The deploy reads it with a read-only deploy key (the secret `HEAD_ELF_DEPLOY_KEY`)
and copies it to `head_elf/site` on the server, which nginx mounts.

To update the game: push the new build to the private repo as the next `web-v<number>`, then set that tag in
`.github/workflows/deploy.yml` ("Fetch Head Elf") and push to `master`. To go back, set an older tag. Players keep their
saves as long as the address stays the same.
