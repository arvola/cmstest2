/*
 * FALLBACK gallery component, using flat fields instead of a list field.
 * Use it only if the list-based gallery.js does not work in the editor.
 * It stores exactly the same HTML, so posts are interchangeable.
 * Up to 8 pictures; fill the slots in order and leave the rest empty.
 */
(function () {
  var SLOTS = 8;

  var escapeHtml = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };
  var unescapeHtml = function (s) {
    return String(s == null ? '' : s)
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  };

  var FIGURE =
    /<figure><img src="([^"]*)" alt="([^"]*)">(?:<figcaption>([\s\S]*?)<\/figcaption>)?<\/figure>/g;

  var fields = [];
  for (var i = 1; i <= SLOTS; i++) {
    fields.push({ name: 'src' + i, label: 'Picture ' + i, widget: 'image', required: false });
    fields.push({
      name: 'alt' + i,
      label: 'Picture ' + i + ' alt text (required if there is a picture)',
      widget: 'string',
      required: false,
    });
    fields.push({
      name: 'caption' + i,
      label: 'Picture ' + i + ' caption (optional)',
      widget: 'string',
      required: false,
    });
  }

  function render(data) {
    var out = [];
    for (var n = 1; n <= SLOTS; n++) {
      var src = data && data['src' + n];
      if (!src) continue;
      var caption = data['caption' + n]
        ? '<figcaption>' + escapeHtml(data['caption' + n]) + '</figcaption>'
        : '';
      out.push(
        '<figure><img src="' + escapeHtml(src) + '" alt="' + escapeHtml(data['alt' + n]) + '">' +
          caption + '</figure>',
      );
    }
    return out.join('\n');
  }

  CMS.registerEditorComponent({
    id: 'gallery',
    label: 'Gallery',
    mode: 'block',
    fields: fields,
    pattern: /<div class="gallery">\n(?<body>[\s\S]*?)\n<\/div>/,
    fromBlock: function (match) {
      var body = (match && match.groups && match.groups.body) || (match && match[1]) || '';
      var data = {};
      var n = 0;
      var m;
      FIGURE.lastIndex = 0;
      while ((m = FIGURE.exec(body)) && n < SLOTS) {
        n++;
        data['src' + n] = unescapeHtml(m[1]);
        data['alt' + n] = unescapeHtml(m[2]);
        data['caption' + n] = unescapeHtml(m[3] || '');
      }
      return data;
    },
    toBlock: function (data) {
      var figures = render(data);
      return figures ? '<div class="gallery">\n' + figures + '\n</div>' : '';
    },
    toPreview: render,
  });
})();
