const githubUsername="wever571";

fetch('https://api.github.com/users/$(githubwever571)/repos')
 .then(response => response.json())
 .then(repos => {
    const ist.innerHTML ='';
    repos.forEach(repo => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;
        repoList.appendChild(listItem);
    })
    })
    .catch(error => {
        repoList.innerHTML = "Failed to load repositories.";
        console.error('Error fetching repositories:', error);
    }