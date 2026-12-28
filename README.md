# Installation instructions
1. Use a github app of your choice (I use github desktop)
2. Download the whole repository.
3. Install node.js
4. Run `npm ci` to install necessary packages.
5. Run `npm run dev` to test website.

If you want to test the built version of the website, run `npm run build`. This will generate a director `dist` with an `index.html` file. You cannot open this file directly; you have to set up a local server to test it (See [this link](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server) for more info).

# Note on code editing practices
This website has version management from git, and it is very much recommended to learn a little bit about how git works first. The general guideline is to create a new *branch* for each edit, and then to merge that branch into the `main` branch when you've finished editing. The website workflow should then do the rest of the job (deploying etc).

For the editor it will be good to get something supporting ESLint (A package which enforces consistent code practices). I (the first IT officer to make this website) personally use VSCode with a ESLint plugin.

# Creating new pages