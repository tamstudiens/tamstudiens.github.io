/* TR metinli eski oyunlar için çeviri katmanı (en / de / es). Oyunun koduna dokunmadan ekrandaki yazıyı çevirir. */
(() => {
const L = new URLSearchParams(location.search).get('lang') || (() => { try { return localStorage.getItem('gv_lang') || 'tr'; } catch (e) { return 'tr'; } })();
const K = ['en', 'de', 'es'].indexOf(L); if (K < 0) return; document.documentElement.lang = L;
const D = `Yılan|Snake|Snake|Serpiente
Skor:|Score:|Punkte:|Puntos:
Skor|Score|Punkte|Puntos
En iyi:|Best:|Rekord:|Récord:
En iyi|Best|Rekord|Récord
Hız|Speed|Tempo|Velocidad
Başlamak için parmağını kaydır|Swipe to start|Wische zum Starten|Desliza para empezar
Yılan kaydırdığın yöne döner|The snake turns where you swipe|Die Schlange folgt deinem Wischen|La serpiente gira hacia donde deslizas
Başlamak için bir yöne bas|Press a direction to start|Drücke eine Richtung zum Start|Pulsa una dirección para empezar
Ok tuşları / WASD / kaydırma|Arrow keys / WASD / swipe|Pfeiltasten / WASD / Wischen|Flechas / WASD / deslizar
Boşluk: duraklat|Space: pause|Leertaste: Pause|Espacio: pausa
Duraklatıldı|Paused|Pausiert|En pausa
Devam etmek için Boşluk|Press Space to resume|Leertaste zum Fortsetzen|Espacio para continuar
Devam etmek için P|Press P to resume|P zum Fortsetzen|Pulsa P para continuar
Oyun bitti|Game over|Spiel vorbei|Fin del juego
Yeni rekor!|New record!|Neuer Rekord!|¡Nuevo récord!
Tekrar oynamak için dokun|Tap to play again|Tippe für eine neue Runde|Toca para jugar otra vez
Çift|Double|Doppel|Doble
Üçlü|Triple|Dreifach|Triple
TETRİS!|TETRIS!|TETRIS!|¡TETRIS!
Sakla|Hold|Halten|Guardar
Sıradaki|Next|Nächste|Siguiente
Seviye|Level|Level|Nivel
Satır|Lines|Reihen|Líneas
Başlamak için dokun ya da Boşluk|Tap or press Space to start|Tippen oder Leertaste zum Start|Toca o pulsa Espacio para empezar
Hareket|Move|Bewegen|Mover
Döndür|Rotate|Drehen|Girar
Hızlı düş|Soft drop|Schneller fallen|Bajar rápido
Anında bırak|Hard drop|Sofort fallen|Caída instantánea
Boşluk|Space|Leertaste|Espacio
Duraklat|Pause|Pause|Pausa
Tekrar için dokun ya da Boşluk|Tap or Space to retry|Tippen oder Leertaste: nochmal|Toca o Espacio para repetir
Tekrar için tıkla ya da Boşluk|Click or Space to retry|Klick oder Leertaste: nochmal|Clic o Espacio para repetir
Flappy Bird|Flappy Bird|Flappy Bird|Flappy Bird
Zıplamak için dokun, tıkla ya da Boşluk|Tap, click or press Space to flap|Tippen, klicken oder Leertaste|Toca, haz clic o Espacio para saltar
Altın madalya|Gold medal|Goldmedaille|Medalla de oro
Gümüş madalya|Silver medal|Silbermedaille|Medalla de plata
Bronz madalya|Bronze medal|Bronzemedaille|Medalla de bronce
Madalya için 5 boru geç|Pass 5 pipes for a medal|5 Röhren für eine Medaille|Pasa 5 tubos para una medalla
Topu yerleştir: fare veya ← →, sonra tıkla|Place the ball: mouse or ← →, then click|Ball platzieren: Maus oder ← →, dann Klick|Coloca la bola: ratón o ← →, luego clic
Yönü seç: tıkla|Choose direction: click|Richtung wählen: Klick|Elige dirección: clic
Gücü seç: tıkla|Choose power: click|Kraft wählen: Klick|Elige fuerza: clic
Güç|Power|Kraft|Fuerza
Taş • Kâğıt • Makas|Rock • Paper • Scissors|Stein • Papier • Schere|Piedra • Papel • Tijera
Taş Kâğıt Makas|Rock Paper Scissors|Schere Stein Papier|Piedra Papel Tijera
Bilgisayar|Computer|Computer|Computadora
Sen|You|Du|Tú
Tur|Round|Runde|Ronda
İlk 3'e|First to 3|Bis 3|Primero en 3
Seçimini yap!|Make your choice!|Triff deine Wahl!|¡Haz tu elección!
Kısayollar: T · K · M veya 1 · 2 · 3|Shortcuts: T · K · M or 1 · 2 · 3|Tasten: T · K · M oder 1 · 2 · 3|Atajos: T · K · M o 1 · 2 · 3
Yeni maç|New match|Neues Match|Nueva partida
Kâğıt|Paper|Papier|Papel
Makas|Scissors|Schere|Tijera
Turu aldın!|You win the round!|Die Runde gehört dir!|¡Ganas la ronda!
Tur bilgisayarın.|The computer wins the round.|Die Runde geht an den Computer.|La ronda es de la computadora.
Berabere! Aynı seçim.|Draw! Same choice.|Unentschieden! Gleiche Wahl.|¡Empate! Misma elección.
Maçı kazandın! 🎉|You won the match! 🎉|Match gewonnen! 🎉|¡Ganaste la partida! 🎉
Maçı kaybettin|You lost the match|Match verloren|Perdiste la partida
Kazandın!|You win!|Gewonnen!|¡Ganaste!
Kazandın|You won|Gewonnen|Ganaste
Kaybettin|You lost|Verloren|Perdiste
Berabere|Draw|Unentschieden|Empate
Toplam|Total|Gesamt|Total
galibiyet|wins|Siege|victorias
mağlubiyet|losses|Niederlagen|derrotas
En uzun seri|Longest streak|Längste Serie|Mejor racha
rekor|best|Rekord|récord
Seri|Streak|Serie|Racha
Maç:|Match:|Match:|Partidas:
SatrançHane|Chess House|Schachhaus|Casa del Ajedrez
Botlarla Oyna|Play Bots|Gegen Bots|Contra bots
İki Kişilik|Two Players|Zwei Spieler|Dos jugadores
Analiz Tahtası|Analysis Board|Analysebrett|Tablero de análisis
Arkadaşla Oyna|Play a Friend|Mit Freund spielen|Con un amigo
Bulmacalar|Puzzles|Aufgaben|Problemas
Öğren|Learn|Lernen|Aprender
Ayarlar|Settings|Einstellungen|Ajustes
Geri al|Undo|Zurück|Deshacer
Çevir|Flip|Drehen|Girar
Yeniden oyna|Play again|Nochmal|Otra vez
Yeniden|Restart|Neu|Reiniciar
Terk|Resign|Aufgeben|Rendirse
Beraberlik anlaşması.|Draw by agreement.|Remis durch Einigung.|Tablas por acuerdo.
Beraberlik|Draw|Remis|Tablas
İpucu:|Hint:|Tipp:|Pista:
İpucu|Hint|Tipp|Pista
Acemi|Beginner|Anfänger|Principiante
Çaylak|Rookie|Neuling|Novato
Amatör|Amateur|Amateur|Aficionado
Orta|Medium|Mittel|Medio
İleri|Advanced|Fortgeschritten|Avanzado
Usta|Master|Meister|Maestro
dk|min|Min|min
Arka sıra matı|Back-rank mate|Grundreihenmatt|Mate de pasillo
Siyah şahın önü kendi piyonlarıyla kapalı.|The black king is boxed in by its own pawns.|Der schwarze König ist von eigenen Bauern eingesperrt.|El rey negro está encerrado por sus propios peones.
Aptal matı|Fool's mate|Narrenmatt|Mate del loco
Beyazın şah kanadı çok zayıfladı.|White's kingside is badly weakened.|Weiß' Königsflügel ist stark geschwächt.|El flanco de rey blanco está muy debilitado.
Kale ile mat|Rook mate|Turmmatt|Mate con torre
Şahın kaçacak karesi yok.|The king has no escape square.|Der König hat kein Fluchtfeld.|El rey no tiene casilla de escape.
Çoban matı|Scholar's mate|Schäfermatt|Mate pastor
f7 yalnızca şahla korunuyor.|f7 is defended only by the king.|f7 wird nur vom König gedeckt.|f7 solo está defendida por el rey.
Boğulma matı|Smothered mate|Ersticktes Matt|Mate ahogado
At, şahı kendi taşlarının arasında yakalar.|The knight traps the king among its own pieces.|Der Springer fängt den König zwischen eigenen Figuren.|El caballo atrapa al rey entre sus propias piezas.
Merdiven matı|Ladder mate|Treppenmatt|Mate de la escalera
İki kale sıra sıra iter.|Two rooks push rank by rank.|Zwei Türme drängen Reihe für Reihe.|Dos torres empujan fila a fila.
Vezirle mat|Queen mate|Damenmatt|Mate con dama
Vezir son sırayı kapatır.|The queen seals the last rank.|Die Dame schließt die letzte Reihe.|La dama cierra la última fila.
At çatalı|Knight fork|Springergabel|Horquilla de caballo
Şaha ve kaleye aynı anda saldır.|Attack king and rook at once.|Greife König und Turm zugleich an.|Ataca al rey y a la torre a la vez.
İtalyan Oyunu|Italian Game|Italienische Partie|Apertura Italiana
Fili c4'e çıkar, f7'yi hedefle, c3-d4 ile merkezi al.|Bishop to c4, target f7, take the centre with c3-d4.|Läufer nach c4, ziele auf f7, Zentrum mit c3-d4.|Alfil a c4, apunta a f7 y toma el centro con c3-d4.
İspanyol Açılışı|Ruy Lopez|Spanische Partie|Apertura Española
Fil c6 atını baskılar; erken rok yap.|The bishop pressures the c6 knight; castle early.|Der Läufer drückt auf den Springer c6; rochiere früh.|El alfil presiona el caballo de c6; enroca pronto.
Vezir Gambiti|Queen's Gambit|Damengambit|Gambito de Dama
Bir piyon feda et, merkezde üstünlük kur.|Offer a pawn to dominate the centre.|Opfere einen Bauern für das Zentrum.|Ofrece un peón para dominar el centro.
Sicilya Savunması|Sicilian Defence|Sizilianische Verteidigung|Defensa Siciliana
Asimetrik oyun: c-piyonuyla merkeze karşı oyna.|Asymmetric play: fight the centre with the c-pawn.|Asymmetrisch: bekämpfe das Zentrum mit dem c-Bauern.|Juego asimétrico: lucha por el centro con el peón c.
Fransız Savunması|French Defence|Französische Verteidigung|Defensa Francesa
Sağlam piyon zinciri kur, f6-e7 ile gelişi tamamla.|Build a solid pawn chain, develop with f6-e7.|Baue eine feste Bauernkette, entwickle mit f6-e7.|Crea una cadena sólida y desarrolla con f6-e7.
Şah Piyonu Açılışı|King's Pawn Opening|Königsbauerneröffnung|Apertura de peón de rey
Vezir Piyonu Açılışı|Queen's Pawn Opening|Damenbauerneröffnung|Apertura de peón de dama
İngiliz Açılışı|English Opening|Englische Eröffnung|Apertura Inglesa
Réti Açılışı|Réti Opening|Réti-Eröffnung|Apertura Réti
Açık Oyun|Open Game|Offenes Spiel|Juego abierto
İskoç Oyunu|Scotch Game|Schottische Partie|Apertura Escocesa
Şah Gambiti|King's Gambit|Königsgambit|Gambito de Rey
Caro-Kann Savunması|Caro-Kann Defence|Caro-Kann-Verteidigung|Defensa Caro-Kann
İskandinav Savunması|Scandinavian Defence|Skandinavische Verteidigung|Defensa Escandinava
Kapalı Oyun|Closed Game|Geschlossenes Spiel|Juego cerrado
Kral Hint Savunması|King's Indian Defence|Königsindische Verteidigung|Defensa India de Rey
Londra Sistemi|London System|Londoner System|Sistema Londres
Vezir + Şah ile mat|Mate with queen + king|Matt mit Dame + König|Mate con dama + rey
Kale + Şah ile mat|Mate with rook + king|Matt mit Turm + König|Mate con torre + rey
Piyon terfisi|Pawn promotion|Bauernumwandlung|Coronación de peón
şah mat ile kazandı!|wins by checkmate!|gewinnt durch Schachmatt!|gana por jaque mate!
Pat — berabere.|Stalemate — draw.|Patt — Remis.|Ahogado — tablas.
Yetersiz materyal — berabere.|Insufficient material — draw.|Zu wenig Material — Remis.|Material insuficiente — tablas.
50 hamle kuralı — berabere.|50-move rule — draw.|50-Züge-Regel — Remis.|Regla de 50 jugadas — tablas.
Üç kez tekrar — berabere.|Threefold repetition — draw.|Dreifache Wiederholung — Remis.|Triple repetición — tablas.
Beyaz kazandı|White wins|Weiß gewinnt|Ganan las blancas
Siyah kazandı|Black wins|Schwarz gewinnt|Ganan las negras
Terfi — taşını seç|Promotion — choose a piece|Umwandlung — Figur wählen|Coronación — elige pieza
Doğru hamle!|Correct move!|Richtiger Zug!|¡Jugada correcta!
çözüldü.|solved.|gelöst.|resuelto.
Bu değil, tekrar dene.|Not that one, try again.|Nicht dieser, versuch es nochmal.|Esa no, inténtalo otra vez.
Bu hamle değil — beklenen hamle okla gösterildi.|Not this move — the arrow shows the expected one.|Nicht dieser Zug — der Pfeil zeigt den richtigen.|Esa no — la flecha muestra la jugada esperada.
Açılış tamamlandı!|Opening complete!|Eröffnung geschafft!|¡Apertura completada!
terk etti|resigned|hat aufgegeben|se rinde
süreyi doldurdu|ran out of time|hat die Zeit überschritten|agotó el tiempo
kazandı!|wins!|gewinnt!|¡gana!
kazandı.|wins.|gewinnt.|gana.
Bot beraberliği kabul etti.|The bot accepted the draw.|Der Bot nimmt das Remis an.|El bot aceptó las tablas.
Bot beraberliği reddetti.|The bot declined the draw.|Der Bot lehnt das Remis ab.|El bot rechazó las tablas.
Rakip beraberliği kabul ediyor mu?|Does your opponent accept the draw?|Nimmt der Gegner das Remis an?|¿Acepta tu rival las tablas?
Geçmiş konum — ⏭ ile canlıya dön|Past position — press ⏭ to go live|Frühere Stellung — ⏭ zurück zum Spiel|Posición anterior — ⏭ para volver
Bot düşünüyor…|Bot is thinking…|Bot denkt nach…|El bot está pensando…
oynuyor|to move|am Zug|juegan
Şah!|Check!|Schach!|¡Jaque!
Hesaplanıyor…|Calculating…|Berechne…|Calculando…
PGN panoya kopyalandı.|PGN copied to clipboard.|PGN kopiert.|PGN copiado.
FEN kopyala / yapıştır:|Copy / paste FEN:|FEN kopieren / einfügen:|Copiar / pegar FEN:
Geçersiz FEN|Invalid FEN|Ungültige FEN|FEN no válido
İnternet gerekli: PeerJS yüklenemedi.|Internet required: PeerJS failed to load.|Internet nötig: PeerJS nicht geladen.|Se necesita internet: PeerJS no cargó.
Kodun:|Your code:|Dein Code:|Tu código:
Arkadaşına gönder ve bağlanmasını bekle…|Send it to your friend and wait for them to join…|Schick ihn deinem Freund und warte…|Envíaselo a tu amigo y espera a que se una…
Bağlandı!|Connected!|Verbunden!|¡Conectado!
Rakip terk etti — sen kazandın!|Opponent resigned — you win!|Gegner gibt auf — du gewinnst!|El rival se rinde — ¡ganaste!
Rakip ayrıldı.|Opponent left.|Gegner hat verlassen.|El rival se fue.
Rakip|Opponent|Gegner|Rival
doğru hamleleri oyna.|play the correct moves.|spiele die richtigen Züge.|juega las jugadas correctas.
Rakibini, rengini ve süreni seç.|Choose your opponent, colour and time.|Wähle Gegner, Farbe und Zeit.|Elige rival, color y tiempo.
Renk|Colour|Farbe|Color
Beyaz taş rengi|White piece colour|Farbe weiße Figuren|Color piezas blancas
Siyah taş rengi|Black piece colour|Farbe schwarze Figuren|Color piezas negras
Beyaz|White|Weiß|Blancas
Siyah|Black|Schwarz|Negras
Rastgele|Random|Zufall|Al azar
Süre|Time|Zeit|Tiempo
Aynı cihazda sırayla oynayın. Beyaz başlar; tahtayı Çevir ile döndürün.|Take turns on one device. White starts; use Flip to turn the board.|Abwechselnd an einem Gerät. Weiß beginnt; mit Drehen wendest du das Brett.|Por turnos en el mismo dispositivo. Empiezan las blancas; usa Girar para voltear.
Yeni oyun başlat|Start new game|Neues Spiel starten|Nueva partida
İki tarafı da serbestçe oyna. Yandaki çubuk ve alttaki grafik motor değerlendirmesidir (beyaz lehine yukarı). Geçmişte bir konuma dönüp yeni bir varyant dene. Sağ tık: kare işareti, sağ tık sürükle: ok.|Play both sides freely. The side bar and the graph show the engine evaluation (up favours White). Go back to any position and try a new line. Right click: mark a square, right drag: arrow.|Spiele beide Seiten frei. Balken und Grafik zeigen die Engine-Bewertung (oben: Weiß besser). Gehe zurück und probiere neue Varianten. Rechtsklick: Feld markieren, ziehen: Pfeil.|Juega ambos bandos libremente. La barra y el gráfico muestran la evaluación (arriba favorece a las blancas). Vuelve atrás y prueba variantes. Clic derecho: marcar casilla, arrastrar: flecha.
Sunucusuz (PeerJS) çalışır, internet gerekir. Oda kur, kodu arkadaşına gönder.|Peer-to-peer, needs internet. Create a room and send the code to your friend.|Direktverbindung, Internet nötig. Erstelle einen Raum und schick den Code.|Conexión directa, requiere internet. Crea una sala y envía el código.
Oda Kur|Create Room|Raum erstellen|Crear sala
Arkadaşının kodu|Your friend's code|Code deines Freundes|Código de tu amigo
Katıl|Join|Beitreten|Unirse
Henüz bağlı değil: oda kur veya katıl.|Not connected yet: create or join a room.|Noch nicht verbunden: Raum erstellen oder beitreten.|Sin conexión: crea una sala o únete.
çözüldü. Mat ve taktik bulmacaları.|solved. Mate and tactics puzzles.|gelöst. Matt- und Taktikaufgaben.|resueltos. Problemas de mate y táctica.
Açılışlar|Openings|Eröffnungen|Aperturas
Oyun sonu (botla)|Endgames (vs bot)|Endspiele (gegen Bot)|Finales (contra bot)
Tahta teması|Board theme|Brettdesign|Tema del tablero
Taş stili|Piece style|Figurenstil|Estilo de piezas
Açık kare (özel tema)|Light square (custom)|Helles Feld (eigenes)|Casilla clara (propio)
Koyu kare (özel tema)|Dark square (custom)|Dunkles Feld (eigenes)|Casilla oscura (propio)
Yasal hamleleri göster|Show legal moves|Mögliche Züge zeigen|Mostrar jugadas legales
Son hamleyi vurgula|Highlight last move|Letzten Zug markieren|Resaltar última jugada
Koordinatları göster|Show coordinates|Koordinaten zeigen|Mostrar coordenadas
Otomatik vezir terfisi|Auto-queen|Automatisch zur Dame|Coronar dama automático
Önceden hamle (premove)|Premoves|Vorauszüge|Prejugadas
Taş animasyonları|Piece animations|Figurenanimation|Animación de piezas
Efektler (parçacık, konfeti)|Effects (particles, confetti)|Effekte (Partikel, Konfetti)|Efectos (partículas, confeti)
Değerlendirme çubuğu|Evaluation bar|Bewertungsbalken|Barra de evaluación
Ses efektleri|Sound effects|Soundeffekte|Efectos de sonido
Ayarları sıfırla|Reset settings|Zurücksetzen|Restablecer ajustes
yeşil|green|grün|verde
kahverengi|brown|braun|marrón
mavi|blue|blau|azul
gece|night|Nacht|noche
mermer|marble|Marmor|mármol
mor|purple|lila|morado
gri|grey|grau|gris
özel|custom|eigenes|propio
klasik|classic|klassisch|clásico
düz|flat|flach|plano
altın|gold|gold|dorado
Taş|Rock|Stein|Piedra`.split('\n').map(r => r.split('|'));
const X = new Map(D.map(r => [r[0], r[K + 1]])), A = [...D].sort((a, b) => b[0].length - a[0].length).map(r => [new RegExp('(?<![\\p{L}])' + r[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'gu'), r[K + 1], r[0]]), C = new Map();
const beat = ['$1 beats $2. $3', '$1 schlägt $2. $3', '$1 vence a $2. $3'][K], youAre = ['You are $1.', 'Du spielst $1.', 'Juegas con $1.'][K];
function tr(s) { if (typeof s !== 'string' || !/\p{L}{2}/u.test(s)) return s; let v = C.get(s); if (v !== undefined) return v; const t = s.trim(); v = X.has(t) ? s.replace(t, () => X.get(t)) : null;
  if (v == null) { v = s.replace(/^(\S+) (\S+)'ı yener\. (.+)$/, beat).replace(/Sen (Beyaz|Siyah)sın\./, youAre); const P = []; for (const [re, to, key] of A) if (v.includes(key)) v = v.replace(re, () => (P.push(to), '\u0001' + (P.length - 1) + '\u0002')); v = v.replace(/\u0001(\d+)\u0002/g, (_, i) => P[i]); }
  if (C.size > 3000) C.clear(); C.set(s, v); return v; }
const p = CanvasRenderingContext2D.prototype; for (const f of ['fillText', 'strokeText', 'measureText']) { const o = p[f]; p[f] = function (s, ...a) { return o.call(this, typeof s === 'string' ? tr(s) : s, ...a); }; }
for (const f of ['alert', 'confirm', 'prompt']) { const o = window[f]; if (o) window[f] = (s, ...a) => o.call(window, tr(String(s ?? '')), ...a); }
const done = new WeakMap();
function text(n) { const s = n.nodeValue; if (!s || done.get(n) === s) return; const u = n.parentNode, g = u && u.nodeName; if (g === 'SCRIPT' || g === 'STYLE') return; if (g === 'OPTION' && !u.hasAttribute('value')) u.setAttribute('value', s.trim()); const v = tr(s); done.set(n, v); if (v !== s) n.nodeValue = v; }
function walk(r) { if (r.nodeType === 3) return text(r); if (r.nodeType !== 1 || r.nodeName === 'SCRIPT' || r.nodeName === 'STYLE') return; for (const a of ['title', 'placeholder', 'aria-label']) for (const e of [r, ...r.querySelectorAll('[' + a + ']')]) if (e.hasAttribute(a)) { const s = e.getAttribute(a), v = tr(s); if (v !== s) e.setAttribute(a, v); } const w = document.createTreeWalker(r, 4); let n; while (n = w.nextNode()) text(n); }
new MutationObserver(m => m.forEach(q => q.type === 'characterData' ? text(q.target) : q.addedNodes.forEach(walk))).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
if (document.body) walk(document.body);
})();
