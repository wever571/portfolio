document.getEventListener("DOMContentLoaded", () => {
    const skills = [ 
     "Web Design",
     "Font-End Development (HTML,CSS,JavaScript)",
     "UI/UX Design",
     "Reading Tech Blogs"
     ];
   
    const skillList = document.getElementById("skill-list");
    skillList.innerHTML = '',
   
     skills.forEach(skill => {
     const li = document.createElement("li");
     li.textContent = skill;
     skillList.appendChild(li);
    });
   });
   
   
   const githubUsername="wever571";
   
   fetch('https://api.github.com/users/$(githubwever571)/repos')
    .then(response => response.json())
    .then(repos => {
       const repoList = document.getElementById("repo-list");
       repoList.innerHTML = '',
            repos.forEach(repo => {
           const li = document.createElement('li');
           li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;
           repoList.appendChild(li);
            });
         })
       .catch(error => {
           const repolist = document.getElementById("repo-list");
        repolist.innerHTML = "Failed to load repositories";
           console.error('Error fetching repositories:', error);
       });
     