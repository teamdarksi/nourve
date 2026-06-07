/**
 * NourVé Co. — Collection Page JS
 * Category filters, sort, view toggle, price slider, pagination
 *
 * @package NourVe_Co
 */

(function(){
  'use strict';

  /* ── CATEGORY TAB FILTER ── */
  document.querySelectorAll('.cat-tab').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.cat-tab').forEach(function(b) { b.classList.remove('on'); });
      this.classList.add('on');
      var cat = this.dataset.cat;
      var visible = 0;
      document.querySelectorAll('#pgrid .pc').forEach(function(card) {
        var show = cat === 'all' || card.dataset.cat === cat;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      var countEl = document.getElementById('productCount');
      if (countEl) countEl.textContent = visible;
    });
  });

  /* ── VIEW TOGGLE ── */
  var gridBtn = document.getElementById('gridView');
  var listBtn = document.getElementById('listView');
  var pgrid = document.getElementById('pgrid');
  if (gridBtn && listBtn && pgrid) {
    gridBtn.addEventListener('click', function() {
      pgrid.classList.remove('list-view');
      this.classList.add('on');
      listBtn.classList.remove('on');
    });
    listBtn.addEventListener('click', function() {
      pgrid.classList.add('list-view');
      this.classList.add('on');
      gridBtn.classList.remove('on');
    });
  }

  /* ── PRICE SLIDER ── */
  var slider = document.getElementById('priceSlider');
  var priceMax = document.getElementById('priceMax');
  if (slider && priceMax) {
    slider.addEventListener('input', function() {
      priceMax.textContent = '$' + this.value;
      var maxPrice = parseFloat(this.value);
      document.querySelectorAll('#pgrid .pc').forEach(function(card) {
        var price = parseFloat(card.dataset.price) || 0;
        card.style.display = price <= maxPrice ? '' : 'none';
      });
    });
  }

  /* ── CLEAR FILTERS ── */
  var clearBtn = document.getElementById('clearFilters');
  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      document.querySelectorAll('#pgrid .pc').forEach(function(c) { c.style.display = ''; });
      var countEl = document.getElementById('productCount');
      if (countEl) countEl.textContent = '15';
      if (slider) { slider.value = 60; }
      if (priceMax) { priceMax.textContent = '$60'; }
      document.querySelectorAll('.cat-tab').forEach(function(b, i) {
        b.classList.toggle('on', i === 0);
      });
    });
  }

  /* ── PAGINATION ── */
  document.querySelectorAll('.pg-btn:not(.on)').forEach(function(b) {
    b.addEventListener('click', function() {
      document.querySelectorAll('.pg-btn').forEach(function(x) { x.classList.remove('on'); });
      this.classList.add('on');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* ── URL PARAM PRE-SELECT CATEGORY ── */
  var params = new URLSearchParams(window.location.search);
  var initCat = params.get('cat');
  if (initCat) {
    var tab = document.querySelector('.cat-tab[data-cat="' + initCat + '"]');
    if (tab) tab.click();
  }

})();
