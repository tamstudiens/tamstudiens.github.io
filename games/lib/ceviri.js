/* Oyun içi yazıları Almanca, İspanyolca, Fransızca ve Rusçaya çevirir. kit.js ve fps.js kendisi yükler (tr ve en'de yüklenmez).
   Yeni yazı eklenince ceviri-de/es/fr/ru.js dosyalarına İngilizcesi anahtar olarak eklenir. Bulunamayan yazı İngilizce kalır ve CEVIR.yok listesine düşer. */
(() => {
  const sc = document.currentScript, u = new URL(sc.src), d = u.searchParams.get('d'); u.searchParams.delete('d'); u.searchParams.delete('lang');
  if (!/^(de|es|fr|ru)$/.test(d)) return;
  document.write('<script src="' + u.pathname.replace(/ceviri\.js$/, 'ceviri-' + d + '.js') + u.search + '"><\/script>');
  const C = new Map(); let R = null;
  const kalip = () => Object.keys(window.CEV).filter(k => /\{\d\}/.test(k) && !k.includes('~')).sort((a, b) => b.length - a.length).map(k => { const n = []; return [new RegExp('^' + k.split(/(\{\d\})/).map(p => /^\{\d\}$/.test(p) ? (n.push(p), '([\\s\\S]+?)') : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$'), n, window.CEV[k]]; });
  const yazi = s => {
    const V = window.CEV; if (!V || !/[A-Za-z]{2}|^\W*[A-Z]\W*$/.test(s)) return s; if (Object.hasOwn(V, s)) return V[s]; let v = C.get(s); if (v !== undefined) return v;
    R = R || kalip(); v = s; let var_ = false; for (const [re, n, to] of R) { const m = re.exec(s); if (m) { v = to.replace(/\{\d\}/g, p => { const i = n.indexOf(p); return i < 0 ? '' : yazi(m[i + 1]); }); var_ = true; break; } }
    if (!var_ && CEVIR.yok.size < 400) CEVIR.yok.add(s); if (C.size > 800) C.clear(); C.set(s, v); return v;
  };
  /* dizi: her satırı [soru, doğru, yanlış, ...] ise tek parça çevrilir; değilse öğeler tek tek */
  const CEVIR = window.CEVIR = x => typeof x === 'string' ? yazi(x) : Array.isArray(x) ? (x.length === 5 && window.CEV && window.CEV[x[0] + '~' + x[1]] ? window.CEV[x[0] + '~' + x[1]].split('~') : x.map(CEVIR)) : x;
  CEVIR.yok = new Set();
})();
