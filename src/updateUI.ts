import type { User } from "./interfaces";

const nameEl = document.getElementById("name")!;
const avatar = document.getElementById("avatar") as HTMLImageElement | null;
const userName = document.getElementById("userName")!;
const bio = document.getElementById("bio")!;
const locationEl = document.getElementById("location")!;
const twitter = document.getElementById("twitter")!;
const publicRepos = document.getElementById("publicRepos")!;
const followers = document.getElementById("followers")!;
const following = document.getElementById("following")!;
const joined = document.getElementById("joined")!;
const githubLink = document.getElementById("githubLink") as HTMLAnchorElement;

export const updateMainUI = (user: User) => {
  nameEl.textContent = user.name ?? "This profile has no bio";
  userName.textContent = user.login;
  bio.textContent = user.bio ?? "No bio available";
  locationEl.textContent = user.location ?? "No location";
  twitter.textContent = user.twitter_username ?? "No Twitter";
  publicRepos.textContent = user.public_repos.toString();
  followers.textContent = user.followers.toString();
  following.textContent = user.following.toString();
  joined.textContent = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    day: "numeric",
    month: "short",
  });
  if (githubLink) githubLink.href = user.html_url;
  if (avatar) {
    avatar.src = user.avatar_url;
    avatar.alt = user.login;
  }
};
