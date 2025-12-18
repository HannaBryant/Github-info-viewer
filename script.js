window.getGitHubInfo = async function () {
    let username = "HannaBryant";

    let userResponse = await fetch(`https://api.github.com/users/${username}`);
    let user = await userResponse.json();

    document.getElementById("avatar").src = user.avatar_url;
    document.getElementById("login").textContent = user.login;
    document.getElementById("public_repos").textContent = user.public_repos;

    let repoResponse = await fetch("https://api.github.com/users/" + username + "/repos");
    let repos = await repoResponse.json();

    let repoList = document.getElementById("repoList");
    repoList.innerHTML = "";

    for( let i = 0; i < repos.length; i++){
        repoList.innerHTML += "<li class='list-group-item'>" + repos[i].name + "</li>";

    }
    
};
window.onload = getGitHubInfo;