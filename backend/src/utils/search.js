// Pencarian multi-kata: setiap kata harus cocok pada salah satu kolom (AND antar kata, OR antar kolom),
// jadi "RG-RAP2260 lantai 2" menemukan perangkat yang modelnya cocok DAN lokasinya cocok.
function searchTokens(q) {
  return String(q ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 8);
}

/** orFor(token) -> array kondisi OR untuk satu kata. Hasil: array untuk digabung ke `where.AND`. */
function tokenSearch(q, orFor) {
  return searchTokens(q).map((tok) => ({ OR: orFor(tok) }));
}

module.exports = { searchTokens, tokenSearch };
