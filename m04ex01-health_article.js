var xhr = new XMLHttpRequest;
var url = './m04ex01-health_article.json';

xhr.open('GET', url, true);
xhr.responseType = 'json';

xhr.onload = function() {
    var articles = xhr.response.articles;
    var articlesDiv = document.getElementById('articles');

    articles.forEach(article => {
        var articleDiv = document.createElement('div');
        articleDiv.classList.add('article');

        var title = document.createElement('h3');
        title.textContent = article.title;

        var description = document.createElement('p');
        description.textContent = article.description;

        var waysHeader = document.createElement('h4');
        waysHeader.textContent = 'Ways to Achieve';

        var waysList = document.createElement('ul');
        article.ways_to_achieve.forEach(way => {
            var wayListed = document.createElement('li');
            wayListed.textContent = way;
            waysList.appendChild(wayListed);
        })

        var benefitsHeader = document.createElement('h4');
        benefitsHeader.textContent = 'Benefits';

        var benefitsList = document.createElement('ul');
        article.benefits.forEach(benefit => {
            var benefitListed = document.createElement('li');
            benefitListed.textContent = benefit;
            benefitsList.appendChild(benefitListed);
        })

        articleDiv.appendChild(title);
        articleDiv.appendChild(description);
        articleDiv.appendChild(waysHeader);
        articleDiv.appendChild(waysList);
        articleDiv.appendChild(benefitsHeader);
        articleDiv.appendChild(benefitsList);

        articlesDiv.appendChild(articleDiv);
    });
}

xhr.send();