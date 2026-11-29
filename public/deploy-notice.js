(function () {
  function showDeployNotice() {
    var root = document.getElementById('root');
    if (!root || root.children.length > 0) return;

    var card = document.createElement('div');
    card.style.fontFamily = 'system-ui, -apple-system, sans-serif';
    card.style.maxWidth = '560px';
    card.style.margin = '48px auto';
    card.style.padding = '24px';
    card.style.border = '1px solid #e5e5e5';
    card.style.borderRadius = '12px';
    card.style.background = '#ffffff';
    card.style.color = '#171717';
    card.style.lineHeight = '1.6';

    var heading = document.createElement('h2');
    heading.style.margin = '0 0 8px';
    heading.style.fontSize = '18px';
    heading.style.fontWeight = '700';
    heading.textContent = 'GitHub Pages Build Source Needs GitHub Actions';

    var intro = document.createElement('p');
    intro.style.margin = '0 0 12px';
    intro.style.fontSize = '14px';
    intro.style.color = '#525252';
    intro.textContent =
      'GitHub Pages is currently serving the unbuilt source branch instead of the compiled Vite app.';

    var list = document.createElement('ol');
    list.style.margin = '0';
    list.style.paddingLeft = '20px';
    list.style.fontSize = '14px';
    list.style.color = '#262626';

    var steps = [
      'Open your repository on GitHub and go to Settings -> Pages.',
      'Under Build and deployment -> Source, select GitHub Actions.',
      'Open the Actions tab and re-run Deploy to GitHub Pages.',
    ];

    for (var i = 0; i < steps.length; i++) {
      var li = document.createElement('li');
      li.textContent = steps[i];
      list.appendChild(li);
    }

    card.appendChild(heading);
    card.appendChild(intro);
    card.appendChild(list);
    root.appendChild(card);
  }

  var mainScript = document.getElementById('app-entry-script');
  if (mainScript) {
    mainScript.addEventListener('error', showDeployNotice);
  }

  if (
    typeof location !== 'undefined' &&
    location.hostname.endsWith('.github.io') &&
    document.querySelector('script[src="/src/main.tsx"]')
  ) {
    showDeployNotice();
  }
})();
