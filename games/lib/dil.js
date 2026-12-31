/* TR metinli eski oyunlar için çeviri katmanı (en / de / es / fr / ru). Oyunun koduna dokunmadan ekrandaki yazıyı çevirir. */
(() => {
const L = new URLSearchParams(location.search).get('lang') || (() => { try { return localStorage.getItem('gv_lang') || 'tr'; } catch (e) { return 'tr'; } })();
const K = ['en', 'de', 'es', 'fr', 'ru'].indexOf(L); if (K < 0) return; document.documentElement.lang = L;
const D = `Yılan|Snake|Snake|Serpiente|Snake|Змейка
Skor:|Score:|Punkte:|Puntos:|Score :|Счёт:
Skor|Score|Punkte|Puntos|Score|Счёт
En iyi:|Best:|Rekord:|Récord:|Record :|Рекорд:
En iyi|Best|Rekord|Récord|Record|Рекорд
Hız|Speed|Tempo|Velocidad|Vitesse|Скорость
Başlamak için parmağını kaydır|Swipe to start|Wische zum Starten|Desliza para empezar|Glisse le doigt pour commencer|Проведи пальцем, чтобы начать
Yılan kaydırdığın yöne döner|The snake turns where you swipe|Die Schlange folgt deinem Wischen|La serpiente gira hacia donde deslizas|Le serpent tourne où tu glisses|Змейка повернёт туда, куда проведёшь
Başlamak için bir yöne bas|Press a direction to start|Drücke eine Richtung zum Start|Pulsa una dirección para empezar|Appuie sur une direction pour commencer|Нажми направление, чтобы начать
Ok tuşları / WASD / kaydırma|Arrow keys / WASD / swipe|Pfeiltasten / WASD / Wischen|Flechas / WASD / deslizar|Flèches / WASD / glisser|Стрелки / WASD / свайп
Boşluk: duraklat|Space: pause|Leertaste: Pause|Espacio: pausa|Espace : pause|Пробел: пауза
Duraklatıldı|Paused|Pausiert|En pausa|En pause|Пауза
Devam etmek için Boşluk|Press Space to resume|Leertaste zum Fortsetzen|Espacio para continuar|Espace pour continuer|Пробел — продолжить
Devam etmek için P|Press P to resume|P zum Fortsetzen|Pulsa P para continuar|P pour continuer|P — продолжить
Oyun bitti|Game over|Spiel vorbei|Fin del juego|Partie terminée|Игра окончена
Yeni rekor!|New record!|Neuer Rekord!|¡Nuevo récord!|Nouveau record !|Новый рекорд!
Tekrar oynamak için dokun|Tap to play again|Tippe für eine neue Runde|Toca para jugar otra vez|Touche pour rejouer|Коснись, чтобы сыграть ещё
Çift|Double|Doppel|Doble|Double|Двойной
Üçlü|Triple|Dreifach|Triple|Triple|Тройной
TETRİS!|TETRIS!|TETRIS!|¡TETRIS!|TETRIS !|ТЕТРИС!
Sakla|Hold|Halten|Guardar|Garder|Запас
Sıradaki|Next|Nächste|Siguiente|Suivant|Далее
Seviye|Level|Level|Nivel|Niveau|Уровень
Satır|Lines|Reihen|Líneas|Lignes|Линии
Başlamak için dokun ya da Boşluk|Tap or press Space to start|Tippen oder Leertaste zum Start|Toca o pulsa Espacio para empezar|Touche ou Espace pour commencer|Коснись или Пробел, чтобы начать
Hareket|Move|Bewegen|Mover|Bouger|Двигать
Döndür|Rotate|Drehen|Girar|Tourner|Повернуть
Hızlı düş|Soft drop|Schneller fallen|Bajar rápido|Descendre vite|Быстрее вниз
Anında bırak|Hard drop|Sofort fallen|Caída instantánea|Lâcher|Сбросить
Boşluk|Space|Leertaste|Espacio|Espace|Пробел
Duraklat|Pause|Pause|Pausa|Pause|Пауза
Tekrar için dokun ya da Boşluk|Tap or Space to retry|Tippen oder Leertaste: nochmal|Toca o Espacio para repetir|Touche ou Espace pour rejouer|Коснись или Пробел — ещё раз
Tekrar için tıkla ya da Boşluk|Click or Space to retry|Klick oder Leertaste: nochmal|Clic o Espacio para repetir|Clic ou Espace pour rejouer|Клик или Пробел — ещё раз
Flappy Bird|Flappy Bird|Flappy Bird|Flappy Bird|Flappy Bird|Flappy Bird
Zıplamak için dokun, tıkla ya da Boşluk|Tap, click or press Space to flap|Tippen, klicken oder Leertaste|Toca, haz clic o Espacio para saltar|Touche, clique ou Espace pour sauter|Коснись, кликни или Пробел — прыжок
Altın madalya|Gold medal|Goldmedaille|Medalla de oro|Médaille d’or|Золотая медаль
Gümüş madalya|Silver medal|Silbermedaille|Medalla de plata|Médaille d’argent|Серебряная медаль
Bronz madalya|Bronze medal|Bronzemedaille|Medalla de bronce|Médaille de bronze|Бронзовая медаль
Madalya için 5 boru geç|Pass 5 pipes for a medal|5 Röhren für eine Medaille|Pasa 5 tubos para una medalla|Passe 5 tuyaux pour une médaille|Пролети 5 труб ради медали
Topu yerleştir: fare veya ← →, sonra tıkla|Place the ball: mouse or ← →, then click|Ball platzieren: Maus oder ← →, dann Klick|Coloca la bola: ratón o ← →, luego clic|Place la boule : souris ou ← →, puis clique|Поставь шар: мышь или ← →, потом клик
Yönü seç: tıkla|Choose direction: click|Richtung wählen: Klick|Elige dirección: clic|Choisis la direction : clique|Выбери направление: клик
Gücü seç: tıkla|Choose power: click|Kraft wählen: Klick|Elige fuerza: clic|Choisis la force : clique|Выбери силу: клик
Güç|Power|Kraft|Fuerza|Force|Сила
Taş • Kâğıt • Makas|Rock • Paper • Scissors|Stein • Papier • Schere|Piedra • Papel • Tijera|Pierre • Feuille • Ciseaux|Камень • Бумага • Ножницы
Taş Kâğıt Makas|Rock Paper Scissors|Schere Stein Papier|Piedra Papel Tijera|Pierre Feuille Ciseaux|Камень, ножницы, бумага
Bilgisayar|Computer|Computer|Computadora|Ordinateur|Компьютер
Sen|You|Du|Tú|Toi|Ты
Tur|Round|Runde|Ronda|Manche|Раунд
İlk 3'e|First to 3|Bis 3|Primero en 3|Premier à 3|До 3 побед
Seçimini yap!|Make your choice!|Triff deine Wahl!|¡Haz tu elección!|Fais ton choix !|Сделай выбор!
Kısayollar: T · K · M veya 1 · 2 · 3|Shortcuts: T · K · M or 1 · 2 · 3|Tasten: T · K · M oder 1 · 2 · 3|Atajos: T · K · M o 1 · 2 · 3|Raccourcis : T · K · M ou 1 · 2 · 3|Клавиши: T · K · M или 1 · 2 · 3
Yeni maç|New match|Neues Match|Nueva partida|Nouveau match|Новый матч
Kâğıt|Paper|Papier|Papel|Feuille|Бумага
Makas|Scissors|Schere|Tijera|Ciseaux|Ножницы
Turu aldın!|You win the round!|Die Runde gehört dir!|¡Ganas la ronda!|Manche gagnée !|Раунд за тобой!
Tur bilgisayarın.|The computer wins the round.|Die Runde geht an den Computer.|La ronda es de la computadora.|Manche pour l’ordinateur.|Раунд за компьютером.
Berabere! Aynı seçim.|Draw! Same choice.|Unentschieden! Gleiche Wahl.|¡Empate! Misma elección.|Égalité ! Même choix.|Ничья! Одинаковый выбор.
Maçı kazandın! 🎉|You won the match! 🎉|Match gewonnen! 🎉|¡Ganaste la partida! 🎉|Match gagné ! 🎉|Ты выиграл матч! 🎉
Maçı kaybettin|You lost the match|Match verloren|Perdiste la partida|Match perdu|Матч проигран
Kazandın!|You win!|Gewonnen!|¡Ganaste!|Gagné !|Победа!
Kazandın|You won|Gewonnen|Ganaste|Gagné|Победа
Kaybettin|You lost|Verloren|Perdiste|Perdu|Поражение
Berabere|Draw|Unentschieden|Empate|Égalité|Ничья
Toplam|Total|Gesamt|Total|Total|Всего
galibiyet|wins|Siege|victorias|victoires|побед
mağlubiyet|losses|Niederlagen|derrotas|défaites|поражений
En uzun seri|Longest streak|Längste Serie|Mejor racha|Plus longue série|Лучшая серия
rekor|best|Rekord|récord|record|рекорд
Seri|Streak|Serie|Racha|Série|Серия
Maç:|Match:|Match:|Partidas:|Match :|Матч:
SatrançHane|Chess House|Schachhaus|Casa del Ajedrez|Maison des Échecs|Дом шахмат
Botlarla Oyna|Play Bots|Gegen Bots|Contra bots|Contre les bots|С ботами
İki Kişilik|Two Players|Zwei Spieler|Dos jugadores|Deux joueurs|Вдвоём
Analiz Tahtası|Analysis Board|Analysebrett|Tablero de análisis|Analyse|Анализ
Arkadaşla Oyna|Play a Friend|Mit Freund spielen|Con un amigo|Avec un ami|С другом
Bulmacalar|Puzzles|Aufgaben|Problemas|Problèmes|Задачи
Öğren|Learn|Lernen|Aprender|Apprendre|Учиться
Ayarlar|Settings|Einstellungen|Ajustes|Réglages|Настройки
Geri al|Undo|Zurück|Deshacer|Annuler|Назад
Çevir|Flip|Drehen|Girar|Retourner|Повернуть
Yeniden oyna|Play again|Nochmal|Otra vez|Rejouer|Ещё раз
Yeniden|Restart|Neu|Reiniciar|Recommencer|Заново
Terk|Resign|Aufgeben|Rendirse|Abandon|Сдаться
Beraberlik anlaşması.|Draw by agreement.|Remis durch Einigung.|Tablas por acuerdo.|Nulle par accord.|Ничья по соглашению.
Beraberlik|Draw|Remis|Tablas|Nulle|Ничья
İpucu:|Hint:|Tipp:|Pista:|Indice :|Подсказка:
İpucu|Hint|Tipp|Pista|Indice|Подсказка
Acemi|Beginner|Anfänger|Principiante|Débutant|Новичок
Çaylak|Rookie|Neuling|Novato|Novice|Ученик
Amatör|Amateur|Amateur|Aficionado|Amateur|Любитель
Orta|Medium|Mittel|Medio|Moyen|Средний
İleri|Advanced|Fortgeschritten|Avanzado|Avancé|Сильный
Usta|Master|Meister|Maestro|Maître|Мастер
dk|min|Min|min|min|мин
Arka sıra matı|Back-rank mate|Grundreihenmatt|Mate de pasillo|Mat du couloir|Мат по последней линии
Siyah şahın önü kendi piyonlarıyla kapalı.|The black king is boxed in by its own pawns.|Der schwarze König ist von eigenen Bauern eingesperrt.|El rey negro está encerrado por sus propios peones.|Le roi noir est enfermé par ses propres pions.|Чёрный король заперт своими пешками.
Aptal matı|Fool's mate|Narrenmatt|Mate del loco|Mat du lion|Дурацкий мат
Beyazın şah kanadı çok zayıfladı.|White's kingside is badly weakened.|Weiß' Königsflügel ist stark geschwächt.|El flanco de rey blanco está muy debilitado.|L’aile roi des blancs est très affaiblie.|Королевский фланг белых сильно ослаблен.
Kale ile mat|Rook mate|Turmmatt|Mate con torre|Mat avec la tour|Мат ладьёй
Şahın kaçacak karesi yok.|The king has no escape square.|Der König hat kein Fluchtfeld.|El rey no tiene casilla de escape.|Le roi n’a aucune case de fuite.|Королю некуда уйти.
Çoban matı|Scholar's mate|Schäfermatt|Mate pastor|Mat du berger|Детский мат
f7 yalnızca şahla korunuyor.|f7 is defended only by the king.|f7 wird nur vom König gedeckt.|f7 solo está defendida por el rey.|f7 n’est défendu que par le roi.|f7 защищает только король.
Boğulma matı|Smothered mate|Ersticktes Matt|Mate ahogado|Mat à l’étouffée|Спёртый мат
At, şahı kendi taşlarının arasında yakalar.|The knight traps the king among its own pieces.|Der Springer fängt den König zwischen eigenen Figuren.|El caballo atrapa al rey entre sus propias piezas.|Le cavalier piège le roi parmi ses pièces.|Конь ловит короля среди его же фигур.
Merdiven matı|Ladder mate|Treppenmatt|Mate de la escalera|Mat de l’escalier|Линейный мат
İki kale sıra sıra iter.|Two rooks push rank by rank.|Zwei Türme drängen Reihe für Reihe.|Dos torres empujan fila a fila.|Deux tours poussent rangée par rangée.|Две ладьи теснят ряд за рядом.
Vezirle mat|Queen mate|Damenmatt|Mate con dama|Mat avec la dame|Мат ферзём
Vezir son sırayı kapatır.|The queen seals the last rank.|Die Dame schließt die letzte Reihe.|La dama cierra la última fila.|La dame ferme la dernière rangée.|Ферзь закрывает последний ряд.
At çatalı|Knight fork|Springergabel|Horquilla de caballo|Fourchette de cavalier|Вилка конём
Şaha ve kaleye aynı anda saldır.|Attack king and rook at once.|Greife König und Turm zugleich an.|Ataca al rey y a la torre a la vez.|Attaque le roi et la tour à la fois.|Напади сразу на короля и ладью.
İtalyan Oyunu|Italian Game|Italienische Partie|Apertura Italiana|Partie italienne|Итальянская партия
Fili c4'e çıkar, f7'yi hedefle, c3-d4 ile merkezi al.|Bishop to c4, target f7, take the centre with c3-d4.|Läufer nach c4, ziele auf f7, Zentrum mit c3-d4.|Alfil a c4, apunta a f7 y toma el centro con c3-d4.|Fou en c4, vise f7, prends le centre avec c3-d4.|Слон на c4, цель f7, займи центр ходами c3-d4.
İspanyol Açılışı|Ruy Lopez|Spanische Partie|Apertura Española|Partie espagnole|Испанская партия
Fil c6 atını baskılar; erken rok yap.|The bishop pressures the c6 knight; castle early.|Der Läufer drückt auf den Springer c6; rochiere früh.|El alfil presiona el caballo de c6; enroca pronto.|Le fou presse le cavalier c6 ; roque tôt.|Слон давит на коня c6; рокируй рано.
Vezir Gambiti|Queen's Gambit|Damengambit|Gambito de Dama|Gambit dame|Ферзевый гамбит
Bir piyon feda et, merkezde üstünlük kur.|Offer a pawn to dominate the centre.|Opfere einen Bauern für das Zentrum.|Ofrece un peón para dominar el centro.|Offre un pion pour dominer le centre.|Отдай пешку и захвати центр.
Sicilya Savunması|Sicilian Defence|Sizilianische Verteidigung|Defensa Siciliana|Défense sicilienne|Сицилианская защита
Asimetrik oyun: c-piyonuyla merkeze karşı oyna.|Asymmetric play: fight the centre with the c-pawn.|Asymmetrisch: bekämpfe das Zentrum mit dem c-Bauern.|Juego asimétrico: lucha por el centro con el peón c.|Jeu asymétrique : combats le centre avec le pion c.|Асимметрия: борись за центр пешкой c.
Fransız Savunması|French Defence|Französische Verteidigung|Defensa Francesa|Défense française|Французская защита
Sağlam piyon zinciri kur, f6-e7 ile gelişi tamamla.|Build a solid pawn chain, develop with f6-e7.|Baue eine feste Bauernkette, entwickle mit f6-e7.|Crea una cadena sólida y desarrolla con f6-e7.|Fais une chaîne de pions solide, développe avec f6-e7.|Построй крепкую цепь пешек, развивайся f6-e7.
Şah Piyonu Açılışı|King's Pawn Opening|Königsbauerneröffnung|Apertura de peón de rey|Ouverture du pion roi|Дебют королевской пешки
Vezir Piyonu Açılışı|Queen's Pawn Opening|Damenbauerneröffnung|Apertura de peón de dama|Ouverture du pion dame|Дебют ферзевой пешки
İngiliz Açılışı|English Opening|Englische Eröffnung|Apertura Inglesa|Ouverture anglaise|Английское начало
Réti Açılışı|Réti Opening|Réti-Eröffnung|Apertura Réti|Ouverture Réti|Дебют Рети
Açık Oyun|Open Game|Offenes Spiel|Juego abierto|Partie ouverte|Открытый дебют
İskoç Oyunu|Scotch Game|Schottische Partie|Apertura Escocesa|Partie écossaise|Шотландская партия
Şah Gambiti|King's Gambit|Königsgambit|Gambito de Rey|Gambit du roi|Королевский гамбит
Caro-Kann Savunması|Caro-Kann Defence|Caro-Kann-Verteidigung|Defensa Caro-Kann|Défense Caro-Kann|Защита Каро-Канн
İskandinav Savunması|Scandinavian Defence|Skandinavische Verteidigung|Defensa Escandinava|Défense scandinave|Скандинавская защита
Kapalı Oyun|Closed Game|Geschlossenes Spiel|Juego cerrado|Partie fermée|Закрытый дебют
Kral Hint Savunması|King's Indian Defence|Königsindische Verteidigung|Defensa India de Rey|Défense est-indienne|Староиндийская защита
Londra Sistemi|London System|Londoner System|Sistema Londres|Système de Londres|Лондонская система
Vezir + Şah ile mat|Mate with queen + king|Matt mit Dame + König|Mate con dama + rey|Mat dame + roi|Мат ферзём и королём
Kale + Şah ile mat|Mate with rook + king|Matt mit Turm + König|Mate con torre + rey|Mat tour + roi|Мат ладьёй и королём
Piyon terfisi|Pawn promotion|Bauernumwandlung|Coronación de peón|Promotion du pion|Превращение пешки
şah mat ile kazandı!|wins by checkmate!|gewinnt durch Schachmatt!|gana por jaque mate!|gagnent par échec et mat !|ставят мат и побеждают!
Pat — berabere.|Stalemate — draw.|Patt — Remis.|Ahogado — tablas.|Pat — nulle.|Пат — ничья.
Yetersiz materyal — berabere.|Insufficient material — draw.|Zu wenig Material — Remis.|Material insuficiente — tablas.|Matériel insuffisant — nulle.|Мало фигур — ничья.
50 hamle kuralı — berabere.|50-move rule — draw.|50-Züge-Regel — Remis.|Regla de 50 jugadas — tablas.|Règle des 50 coups — nulle.|Правило 50 ходов — ничья.
Üç kez tekrar — berabere.|Threefold repetition — draw.|Dreifache Wiederholung — Remis.|Triple repetición — tablas.|Triple répétition — nulle.|Троекратное повторение — ничья.
Beyaz kazandı|White wins|Weiß gewinnt|Ganan las blancas|Les blancs gagnent|Белые победили
Siyah kazandı|Black wins|Schwarz gewinnt|Ganan las negras|Les noirs gagnent|Чёрные победили
Terfi — taşını seç|Promotion — choose a piece|Umwandlung — Figur wählen|Coronación — elige pieza|Promotion — choisis une pièce|Превращение — выбери фигуру
Doğru hamle!|Correct move!|Richtiger Zug!|¡Jugada correcta!|Bon coup !|Верный ход!
çözüldü.|solved.|gelöst.|resuelto.|résolu.|решено.
Bu değil, tekrar dene.|Not that one, try again.|Nicht dieser, versuch es nochmal.|Esa no, inténtalo otra vez.|Pas celui-là, réessaie.|Не то, попробуй ещё.
Bu hamle değil — beklenen hamle okla gösterildi.|Not this move — the arrow shows the expected one.|Nicht dieser Zug — der Pfeil zeigt den richtigen.|Esa no — la flecha muestra la jugada esperada.|Pas ce coup — la flèche montre le bon.|Не этот ход — стрелка показывает нужный.
Açılış tamamlandı!|Opening complete!|Eröffnung geschafft!|¡Apertura completada!|Ouverture terminée !|Дебют пройден!
terk etti|resigned|hat aufgegeben|se rinde|abandonnent|сдались
süreyi doldurdu|ran out of time|hat die Zeit überschritten|agotó el tiempo|n’ont plus de temps|просрочили время
kazandı!|wins!|gewinnt!|¡gana!|gagne !|победа!
kazandı.|wins.|gewinnt.|gana.|gagne.|победа.
Bot beraberliği kabul etti.|The bot accepted the draw.|Der Bot nimmt das Remis an.|El bot aceptó las tablas.|Le bot accepte la nulle.|Бот согласен на ничью.
Bot beraberliği reddetti.|The bot declined the draw.|Der Bot lehnt das Remis ab.|El bot rechazó las tablas.|Le bot refuse la nulle.|Бот отказался от ничьей.
Rakip beraberliği kabul ediyor mu?|Does your opponent accept the draw?|Nimmt der Gegner das Remis an?|¿Acepta tu rival las tablas?|Ton adversaire accepte-t-il la nulle ?|Соперник согласен на ничью?
Geçmiş konum — ⏭ ile canlıya dön|Past position — press ⏭ to go live|Frühere Stellung — ⏭ zurück zum Spiel|Posición anterior — ⏭ para volver|Ancienne position — ⏭ pour revenir|Прошлая позиция — ⏭ вернуться
Bot düşünüyor…|Bot is thinking…|Bot denkt nach…|El bot está pensando…|Le bot réfléchit…|Бот думает…
oynuyor|to move|am Zug|juegan|à jouer|ходят
Şah!|Check!|Schach!|¡Jaque!|Échec !|Шах!
Hesaplanıyor…|Calculating…|Berechne…|Calculando…|Calcul…|Считаю…
PGN panoya kopyalandı.|PGN copied to clipboard.|PGN kopiert.|PGN copiado.|PGN copié.|PGN скопирован.
FEN kopyala / yapıştır:|Copy / paste FEN:|FEN kopieren / einfügen:|Copiar / pegar FEN:|Copier / coller FEN :|Копировать / вставить FEN:
Geçersiz FEN|Invalid FEN|Ungültige FEN|FEN no válido|FEN non valide|Неверный FEN
İnternet gerekli: PeerJS yüklenemedi.|Internet required: PeerJS failed to load.|Internet nötig: PeerJS nicht geladen.|Se necesita internet: PeerJS no cargó.|Internet requis : PeerJS non chargé.|Нужен интернет: PeerJS не загрузился.
Kodun:|Your code:|Dein Code:|Tu código:|Ton code :|Твой код:
Arkadaşına gönder ve bağlanmasını bekle…|Send it to your friend and wait for them to join…|Schick ihn deinem Freund und warte…|Envíaselo a tu amigo y espera a que se una…|Envoie-le à ton ami et attends-le…|Отправь его другу и подожди…
Bağlandı!|Connected!|Verbunden!|¡Conectado!|Connecté !|Подключено!
Rakip terk etti — sen kazandın!|Opponent resigned — you win!|Gegner gibt auf — du gewinnst!|El rival se rinde — ¡ganaste!|L’adversaire abandonne — tu gagnes !|Соперник сдался — ты победил!
Rakip ayrıldı.|Opponent left.|Gegner hat verlassen.|El rival se fue.|L’adversaire est parti.|Соперник вышел.
Rakip|Opponent|Gegner|Rival|Adversaire|Соперник
doğru hamleleri oyna.|play the correct moves.|spiele die richtigen Züge.|juega las jugadas correctas.|joue les bons coups.|играй верные ходы.
Rakibini, rengini ve süreni seç.|Choose your opponent, colour and time.|Wähle Gegner, Farbe und Zeit.|Elige rival, color y tiempo.|Choisis l’adversaire, la couleur et le temps.|Выбери соперника, цвет и время.
Renk|Colour|Farbe|Color|Couleur|Цвет
Beyaz taş rengi|White piece colour|Farbe weiße Figuren|Color piezas blancas|Couleur des pièces blanches|Цвет белых фигур
Siyah taş rengi|Black piece colour|Farbe schwarze Figuren|Color piezas negras|Couleur des pièces noires|Цвет чёрных фигур
Beyaz|White|Weiß|Blancas|Blancs|Белые
Siyah|Black|Schwarz|Negras|Noirs|Чёрные
Rastgele|Random|Zufall|Al azar|Au hasard|Случайно
Süre|Time|Zeit|Tiempo|Temps|Время
Aynı cihazda sırayla oynayın. Beyaz başlar; tahtayı Çevir ile döndürün.|Take turns on one device. White starts; use Flip to turn the board.|Abwechselnd an einem Gerät. Weiß beginnt; mit Drehen wendest du das Brett.|Por turnos en el mismo dispositivo. Empiezan las blancas; usa Girar para voltear.|Jouez chacun votre tour sur le même appareil. Les blancs commencent ; « Retourner » tourne l’échiquier.|Играйте по очереди на одном устройстве. Белые начинают; «Повернуть» разворачивает доску.
Yeni oyun başlat|Start new game|Neues Spiel starten|Nueva partida|Nouvelle partie|Новая игра
İki tarafı da serbestçe oyna. Yandaki çubuk ve alttaki grafik motor değerlendirmesidir (beyaz lehine yukarı). Geçmişte bir konuma dönüp yeni bir varyant dene. Sağ tık: kare işareti, sağ tık sürükle: ok.|Play both sides freely. The side bar and the graph show the engine evaluation (up favours White). Go back to any position and try a new line. Right click: mark a square, right drag: arrow.|Spiele beide Seiten frei. Balken und Grafik zeigen die Engine-Bewertung (oben: Weiß besser). Gehe zurück und probiere neue Varianten. Rechtsklick: Feld markieren, ziehen: Pfeil.|Juega ambos bandos libremente. La barra y el gráfico muestran la evaluación (arriba favorece a las blancas). Vuelve atrás y prueba variantes. Clic derecho: marcar casilla, arrastrar: flecha.|Joue librement les deux camps. La barre et le graphique montrent l’évaluation (en haut : mieux pour les blancs). Reviens en arrière et essaie d’autres variantes. Clic droit : marquer une case, glisser : flèche.|Играй за обе стороны. Полоса и график показывают оценку (вверх — лучше белым). Вернись назад и попробуй другой вариант. Правый клик: отметить клетку, протянуть: стрелка.
Sunucusuz (PeerJS) çalışır, internet gerekir. Oda kur, kodu arkadaşına gönder.|Peer-to-peer, needs internet. Create a room and send the code to your friend.|Direktverbindung, Internet nötig. Erstelle einen Raum und schick den Code.|Conexión directa, requiere internet. Crea una sala y envía el código.|Connexion directe, internet requis. Crée une salle et envoie le code à ton ami.|Прямая связь, нужен интернет. Создай комнату и отправь код другу.
Oda Kur|Create Room|Raum erstellen|Crear sala|Créer une salle|Создать комнату
Arkadaşının kodu|Your friend's code|Code deines Freundes|Código de tu amigo|Code de ton ami|Код друга
Katıl|Join|Beitreten|Unirse|Rejoindre|Войти
Henüz bağlı değil: oda kur veya katıl.|Not connected yet: create or join a room.|Noch nicht verbunden: Raum erstellen oder beitreten.|Sin conexión: crea una sala o únete.|Pas encore connecté : crée ou rejoins une salle.|Нет связи: создай комнату или войди.
çözüldü. Mat ve taktik bulmacaları.|solved. Mate and tactics puzzles.|gelöst. Matt- und Taktikaufgaben.|resueltos. Problemas de mate y táctica.|résolus. Problèmes de mat et de tactique.|решено. Задачи на мат и тактику.
Açılışlar|Openings|Eröffnungen|Aperturas|Ouvertures|Дебюты
Oyun sonu (botla)|Endgames (vs bot)|Endspiele (gegen Bot)|Finales (contra bot)|Finales (contre bot)|Эндшпиль (с ботом)
Tahta teması|Board theme|Brettdesign|Tema del tablero|Thème de l’échiquier|Вид доски
Taş stili|Piece style|Figurenstil|Estilo de piezas|Style des pièces|Вид фигур
Açık kare (özel tema)|Light square (custom)|Helles Feld (eigenes)|Casilla clara (propio)|Case claire (perso)|Светлая клетка (свой)
Koyu kare (özel tema)|Dark square (custom)|Dunkles Feld (eigenes)|Casilla oscura (propio)|Case foncée (perso)|Тёмная клетка (свой)
Yasal hamleleri göster|Show legal moves|Mögliche Züge zeigen|Mostrar jugadas legales|Montrer les coups possibles|Показывать ходы
Son hamleyi vurgula|Highlight last move|Letzten Zug markieren|Resaltar última jugada|Marquer le dernier coup|Выделять последний ход
Koordinatları göster|Show coordinates|Koordinaten zeigen|Mostrar coordenadas|Montrer les coordonnées|Показывать координаты
Otomatik vezir terfisi|Auto-queen|Automatisch zur Dame|Coronar dama automático|Dame automatique|Сразу в ферзя
Önceden hamle (premove)|Premoves|Vorauszüge|Prejugadas|Coups d’avance|Ход заранее
Taş animasyonları|Piece animations|Figurenanimation|Animación de piezas|Animation des pièces|Анимация фигур
Efektler (parçacık, konfeti)|Effects (particles, confetti)|Effekte (Partikel, Konfetti)|Efectos (partículas, confeti)|Effets (particules, confettis)|Эффекты (частицы, конфетти)
Değerlendirme çubuğu|Evaluation bar|Bewertungsbalken|Barra de evaluación|Barre d’évaluation|Полоса оценки
Ses efektleri|Sound effects|Soundeffekte|Efectos de sonido|Effets sonores|Звуки
Ayarları sıfırla|Reset settings|Zurücksetzen|Restablecer ajustes|Réinitialiser|Сбросить настройки
yeşil|green|grün|verde|vert|зелёная
kahverengi|brown|braun|marrón|marron|коричневая
mavi|blue|blau|azul|bleu|синяя
gece|night|Nacht|noche|nuit|ночь
mermer|marble|Marmor|mármol|marbre|мрамор
mor|purple|lila|morado|violet|фиолетовая
gri|grey|grau|gris|gris|серая
özel|custom|eigenes|propio|perso|своя
klasik|classic|klassisch|clásico|classique|классика
düz|flat|flach|plano|plat|плоские
altın|gold|gold|dorado|or|золото
Topu parmağınla yerleştir, sonra dokun|Place the ball with your finger, then tap|Ball mit dem Finger platzieren, dann tippen|Coloca la bola con el dedo y toca|Place la boule avec le doigt, puis touche|Поставь шар пальцем, потом коснись
Yönü seç: dokun|Choose direction: tap|Richtung wählen: tippen|Elige dirección: toca|Choisis la direction : touche|Выбери направление: коснись
Gücü seç: dokun|Choose power: tap|Kraft wählen: tippen|Elige fuerza: toca|Choisis la force : touche|Выбери силу: коснись
Zıplamak için dokun|Tap to flap|Tippen zum Flattern|Toca para saltar|Touche pour sauter|Коснись — прыжок
Tekrar için dokun|Tap to retry|Tippen: nochmal|Toca para repetir|Touche pour rejouer|Коснись — ещё раз
Bot|Bot|Bot|Bot|Bot|Бот
Oluk!|Gutter!|Rinne!|¡Canaleta!|Gouttière !|Жёлоб!
Iska!|Miss!|Daneben!|¡Fallo!|Raté !|Мимо!
STRIKE!|STRIKE!|STRIKE!|¡STRIKE!|STRIKE !|СТРАЙК!
SPARE!|SPARE!|SPARE!|¡SPARE!|SPARE !|СПЭР!
İnternet gerekli: bağlantı dosyası yüklenemedi.|Internet required: the connection file failed to load.|Internet nötig: Verbindungsdatei nicht geladen.|Se necesita internet: no cargó el archivo de conexión.|Internet requis : fichier de connexion non chargé.|Нужен интернет: файл связи не загрузился.
⏳ Oda aranıyor… Kod doğru mu? Arkadaşın oyunu açık tutsun.|⏳ Looking for the room… Is the code right? Your friend must keep the game open.|⏳ Suche den Raum… Stimmt der Code? Dein Freund muss das Spiel offen lassen.|⏳ Buscando la sala… ¿Está bien el código? Tu amigo debe tener el juego abierto.|⏳ Recherche de la salle… Le code est bon ? Ton ami doit garder le jeu ouvert.|⏳ Ищем комнату… Код верный? У друга игра должна быть открыта.
✔ Kopyalandı|✔ Copied|✔ Kopiert|✔ Copiado|✔ Copié|✔ Скопировано
Oda kuruluyor…|Creating room…|Raum wird erstellt…|Creando sala…|Création de la salle…|Создаём комнату…
Bağlanıyor…|Connecting…|Verbinde…|Conectando…|Connexion…|Подключение…
Bu oda dolu.|This room is full.|Dieser Raum ist voll.|Esta sala está llena.|Cette salle est pleine.|Комната заполнена.
Rakibin bağlantısı koptu, bekleniyor…|Opponent lost connection, waiting…|Verbindung des Gegners weg, warte…|El rival perdió la conexión, esperando…|L’adversaire est déconnecté, on attend…|Соперник потерял связь, ждём…
Rakip geri dönmedi.|Opponent did not come back.|Der Gegner kam nicht zurück.|El rival no volvió.|L’adversaire n’est pas revenu.|Соперник не вернулся.
Odaya dönülüyor…|Returning to the room…|Zurück in den Raum…|Volviendo a la sala…|Retour dans la salle…|Возвращаемся в комнату…
: en iyi hamleyi bul.|: find the best move.|: finde den besten Zug.|: busca la mejor jugada.| : trouve le meilleur coup.|: найди лучший ход.
Oda kur, çıkan 5 rakamı arkadaşına söyle.|Create a room and tell your friend the 5 digits.|Erstelle einen Raum und sag deinem Freund die 5 Ziffern.|Crea una sala y dile los 5 números a tu amigo.|Crée une salle et donne les 5 chiffres à ton ami.|Создай комнату и скажи другу 5 цифр.
Taş|Rock|Stein|Piedra|Pierre|Камень`.split('\n').map(r => r.split('|'));
const X = new Map(D.map(r => [r[0], r[K + 1]])), A = [...D].sort((a, b) => b[0].length - a[0].length).map(r => [new RegExp('(?<![\\p{L}])' + r[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'gu'), r[K + 1], r[0]]), C = new Map();
const beat = ['$1 beats $2. $3', '$1 schlägt $2. $3', '$1 vence a $2. $3', '$1 bat $2. $3', '$1 бьёт $2. $3'][K], youAre = ['You are $1.', 'Du spielst $1.', 'Juegas con $1.', 'Tu joues les $1.', 'Твои фигуры: $1.'][K];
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
