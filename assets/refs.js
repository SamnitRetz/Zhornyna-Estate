/* Клікабельні посилання на джерела в повному тексті статей.
   [1], [2, 4], [4; 5], [2–4] у тексті ведуть на джерело в списку літератури на тій самій сторінці;
   біля джерела — стрілка ↑ назад до місця в тексті. Працює для всіх сторінок архіву (layout document). */
(function () {
  var HEAD = /^(література|список використаних джерел|список літератури|references|literature)$/i;
  var CITE = /\[(\d{1,3}(?:\s*[,;–—-]\s*\d{1,3})*)\]/g;

  function refsList(box) {
    var hs = box.querySelectorAll('h2, h3, h4');
    for (var i = hs.length - 1; i >= 0; i--) {
      if (!HEAD.test(hs[i].textContent.trim())) continue;
      for (var el = hs[i].nextElementSibling; el; el = el.nextElementSibling) {
        if (el.tagName === 'OL') return el;
        if (/^H[1-4]$/.test(el.tagName)) break;
      }
    }
    return null;
  }

  function expand(s) {
    var out = [];
    s.split(/\s*[,;]\s*/).forEach(function (part) {
      var m = part.match(/^(\d+)\s*[–—-]\s*(\d+)$/);
      if (m) { for (var n = +m[1]; n <= +m[2] && n - m[1] < 50; n++) out.push(n); }
      else if (/^\d+$/.test(part)) out.push(+part);
    });
    return out;
  }

  document.querySelectorAll('.fulltext').forEach(function (box, bi) {
    var ol = refsList(box);
    if (!ol) return;
    var pre = bi === 0 ? 'ref-' : 'ref' + (bi + 1) + '-';
    var items = {}, start = ol.start || 1, idx = 0;
    Array.prototype.forEach.call(ol.children, function (li) {
      if (li.tagName !== 'LI') return;
      var n = li.value || (start + idx);
      idx++;
      li.id = pre + n;
      items[n] = { li: li, back: [] };
    });

    var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, {
      acceptNode: function (t) {
        if (ol.contains(t)) return NodeFilter.FILTER_REJECT;
        var p = t.parentNode;
        while (p && p !== box) {
          if (p.tagName === 'A' || p.classList.contains('page-mark') || /^H[1-6]$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        CITE.lastIndex = 0;
        return CITE.test(t.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    var k = 0;
    nodes.forEach(function (t) {
      var s = t.nodeValue, frag = document.createDocumentFragment(), last = 0, m, any = false;
      CITE.lastIndex = 0;
      while ((m = CITE.exec(s))) {
        var nums = expand(m[1]);
        if (!nums.length || !nums.some(function (n) { return items[n]; })) continue;
        any = true;
        frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var span = document.createElement('span');
        span.className = 'cite-ref';
        // Перетворюємо кожне число всередині дужок на посилання, зберігаючи розділові знаки оригіналу.
        var inner = m[0], re = /\d+/g, pos = 0, d;
        while ((d = re.exec(inner))) {
          span.appendChild(document.createTextNode(inner.slice(pos, d.index)));
          var n = +d[0];
          if (!items[n]) { span.appendChild(document.createTextNode(d[0])); pos = d.index + d[0].length; continue; }
          var a = document.createElement('a');
          a.href = '#' + pre + n;
          a.textContent = d[0];
          a.id = pre.replace('ref', 'cite') + (++k);
          a.title = items[n].li.textContent.trim().slice(0, 200);
          items[n].back.push(a.id);
          span.appendChild(a);
          pos = d.index + d[0].length;
        }
        span.appendChild(document.createTextNode(inner.slice(pos)));
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      if (!any) return;
      frag.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });

    Object.keys(items).forEach(function (n) {
      var it = items[n];
      if (!it.back.length) return;
      var b = document.createElement('span');
      b.className = 'backrefs';
      it.back.forEach(function (id, i) {
        var a = document.createElement('a');
        a.href = '#' + id;
        a.textContent = it.back.length === 1 ? '↑' : '↑' + String.fromCharCode(97 + i);
        a.title = 'Повернутися до місця в тексті';
        b.appendChild(a);
      });
      it.li.insertBefore(b, it.li.firstChild);
    });
  });
})();
