/*
 * Gallery editor component for Sveltia CMS.
 *
 * Stored in the Markdown body as plain HTML, using the same <figure> markup
 * that the built-in image component writes:
 *
 *   <div class="gallery">
 *   <figure><img src="/uploads/a.jpg" alt="Alt text"><figcaption>Caption</figcaption></figure>
 *   <figure><img src="/uploads/b.jpg" alt="Alt text"></figure>
 *   </div>
 *
 * The site build turns that into the thumbnail gallery. Alt text and caption
 * are separate fields, and alt text is required.
 */
(function () {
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

  function parseItems(body) {
    var items = [];
    var m;
    FIGURE.lastIndex = 0;
    while ((m = FIGURE.exec(body || ''))) {
      items.push({
        src: unescapeHtml(m[1]),
        alt: unescapeHtml(m[2]),
        caption: unescapeHtml(m[3] || ''),
      });
    }
    return items;
  }

  function renderItems(items) {
    return (items || [])
      .filter(function (item) {
        return item && item.src;
      })
      .map(function (item) {
        var caption = item.caption
          ? '<figcaption>' + escapeHtml(item.caption) + '</figcaption>'
          : '';
        return (
          '<figure><img src="' +
          escapeHtml(item.src) +
          '" alt="' +
          escapeHtml(item.alt) +
          '">' +
          caption +
          '</figure>'
        );
      })
      .join('\n');
  }

  CMS.registerEditorComponent({
    id: 'gallery',
    label: 'Gallery',
    mode: 'block',
    fields: [
      {
        name: 'items',
        label: 'Pictures',
        label_singular: 'Picture',
        widget: 'list',
        fields: [
          { name: 'src', label: 'Picture', widget: 'image' },
          {
            name: 'alt',
            label: 'Alt text (describe what is in the picture)',
            widget: 'string',
          },
          {
            name: 'caption',
            label: 'Caption (visible text under the picture, optional)',
            widget: 'string',
            required: false,
          },
        ],
      },
    ],
    pattern: /<div class="gallery">\n(?<body>[\s\S]*?)\n<\/div>/,
    fromBlock: function (match) {
      var body = (match && match.groups && match.groups.body) || (match && match[1]) || '';
      return { items: parseItems(body) };
    },
    toBlock: function (data) {
      var figures = renderItems(data && data.items);
      return figures ? '<div class="gallery">\n' + figures + '\n</div>' : '';
    },
    toPreview: function (data) {
      return renderItems(data && data.items);
    },
  });

  // Exposed only so the round-trip test can reach the helpers.
  if (typeof module !== 'undefined') {
    module.exports = { parseItems: parseItems, renderItems: renderItems };
  }
})();
