/* Chess.com’dagi hisob: reyting va o‘yinlar soni o‘zi yangilanadi (haqiqiy ma’lumot, kalitsiz API).
   Javob kelmasa, faqat hisobga havola qoladi. Xotiradagi kalitda hisob nomi bor: hisob almashsa, eskisining sonlari chiqib qolmaydi. */
(function () {
  const quti = document.getElementById("chesscom-hisob");
  jonli("chesscom-sardor_khudoyorov", "https://api.chess.com/pub/player/sardor_khudoyorov/stats", j => {
    const { last, record: r } = j.chess_rapid;
    return { reyting: last.rating, oyin: r.win + r.loss + r.draw, galaba: r.win };
  }).then(h => {
    for (const [k, v] of Object.entries(h)) quti.querySelector(`[data-son="${k}"]`).textContent = v;
    quti.hidden = false;
  }, () => { /* sonlar yashirin qolaveradi */ });
})();
