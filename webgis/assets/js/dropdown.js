/* CafeYuk! — dropdown kustom bergaya retro.
   Daftar pilihan <select> bawaan browser tidak bisa diwarnai (hover selalu biru),
   jadi setiap <select data-dd> dibungkus tombol + listbox buatan sendiri.
   <select> aslinya tetap ada (tersembunyi) sebagai sumber nilai, sehingga
   kode filter cukup membaca select.value dan mendengar event "change". */
(function () {
  'use strict';
  var all = [];
  var openDd = null;

  function enhance(select) {
    var wrap = document.createElement('div');
    wrap.className = 'dd';
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.classList.add('dd-native');
    select.setAttribute('tabindex', '-1');
    select.setAttribute('aria-hidden', 'true');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = select.id + '-btn';
    btn.className = select.className.replace('dd-native', '').trim() + ' dd-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    var text = document.createElement('span');
    text.className = 'dd-text';
    btn.appendChild(text);

    var list = document.createElement('ul');
    list.className = 'dd-list';
    list.id = select.id + '-list';
    list.setAttribute('role', 'listbox');
    list.setAttribute('tabindex', '-1');
    list.hidden = true;
    btn.setAttribute('aria-controls', list.id);

    wrap.appendChild(btn);
    wrap.appendChild(list);

    // label lama menunjuk ke select → arahkan ke tombol
    var label = document.querySelector('label[for="' + select.id + '"]');
    if (label) {
      label.setAttribute('for', btn.id);
      if (!label.id) label.id = select.id + '-label';
      list.setAttribute('aria-labelledby', label.id);
      btn.setAttribute('aria-labelledby', label.id + ' ' + btn.id);
    }

    var dd = { select: select, wrap: wrap, btn: btn, text: text, list: list, active: -1 };
    all.push(dd);
    refresh(dd);

    btn.addEventListener('click', function () { dd.list.hidden ? open(dd) : close(dd, true); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(dd); }
    });
    list.addEventListener('keydown', function (e) { onKey(dd, e); });
    list.addEventListener('mousemove', function (e) {
      var li = e.target.closest('.dd-opt');
      if (li) setActive(dd, Number(li.getAttribute('data-i')), false);
    });
    list.addEventListener('click', function (e) {
      var li = e.target.closest('.dd-opt');
      if (li) choose(dd, Number(li.getAttribute('data-i')));
    });
  }

  function opts(dd) { return Array.prototype.slice.call(dd.select.options); }

  function refresh(dd) {
    var o = dd.select.options[dd.select.selectedIndex];
    dd.text.textContent = o ? o.textContent : '';
    if (dd.btn.classList.contains('field')) dd.btn.classList.toggle('is-set', !!dd.select.value);
  }

  function build(dd) {
    var sel = dd.select.selectedIndex;
    dd.list.innerHTML = '';
    opts(dd).forEach(function (o, i) {
      var li = document.createElement('li');
      li.className = 'dd-opt';
      li.id = dd.list.id + '-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('data-i', i);
      li.setAttribute('aria-selected', i === sel ? 'true' : 'false');
      li.textContent = o.textContent;
      dd.list.appendChild(li);
    });
  }

  function open(dd) {
    if (openDd && openDd !== dd) close(openDd, false);
    build(dd);
    dd.list.hidden = false;
    dd.wrap.classList.add('is-open');
    dd.btn.setAttribute('aria-expanded', 'true');
    openDd = dd;
    setActive(dd, Math.max(0, dd.select.selectedIndex), true);
    dd.list.focus({ preventScroll: true });
  }

  function close(dd, focusBtn) {
    dd.list.hidden = true;
    dd.wrap.classList.remove('is-open');
    dd.btn.setAttribute('aria-expanded', 'false');
    dd.list.removeAttribute('aria-activedescendant');
    if (openDd === dd) openDd = null;
    if (focusBtn) dd.btn.focus();
  }

  function setActive(dd, i, scroll) {
    var items = dd.list.children;
    if (!items.length) return;
    i = Math.max(0, Math.min(items.length - 1, i));
    if (dd.active >= 0 && items[dd.active]) items[dd.active].classList.remove('is-active');
    dd.active = i;
    items[i].classList.add('is-active');
    dd.list.setAttribute('aria-activedescendant', items[i].id);
    if (scroll) items[i].scrollIntoView({ block: 'nearest' });
  }

  function choose(dd, i) {
    var changed = dd.select.selectedIndex !== i;
    dd.select.selectedIndex = i;
    close(dd, true);
    refresh(dd);
    if (changed) dd.select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  var typed = '', typedTimer;
  function onKey(dd, e) {
    var n = dd.list.children.length;
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActive(dd, dd.active + 1, true); break;
      case 'ArrowUp': e.preventDefault(); setActive(dd, dd.active - 1, true); break;
      case 'Home': e.preventDefault(); setActive(dd, 0, true); break;
      case 'End': e.preventDefault(); setActive(dd, n - 1, true); break;
      case 'Enter': case ' ': e.preventDefault(); choose(dd, dd.active); break;
      case 'Escape': e.preventDefault(); e.stopPropagation(); close(dd, true); break;
      case 'Tab': close(dd, false); break;
      default:
        if (e.key.length === 1) { // lompat dengan mengetik huruf awal
          clearTimeout(typedTimer);
          typed += e.key.toLowerCase();
          typedTimer = setTimeout(function () { typed = ''; }, 600);
          var items = opts(dd);
          for (var k = 0; k < items.length; k++) {
            if (items[k].textContent.toLowerCase().indexOf(typed) === 0) { setActive(dd, k, true); break; }
          }
        }
    }
  }

  document.addEventListener('mousedown', function (e) {
    if (openDd && !openDd.wrap.contains(e.target)) close(openDd, false);
  });
  window.addEventListener('resize', function () { if (openDd) close(openDd, false); });

  Array.prototype.forEach.call(document.querySelectorAll('select[data-dd]'), enhance);

  window.CafeDropdown = { refreshAll: function () { all.forEach(refresh); } };
})();
