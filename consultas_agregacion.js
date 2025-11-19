// 1. Contar películas por género
db.peliculas.aggregate([
  { $group: { _id: "$genero", total: { $sum: 1 } } }
])

// 2. Promedio de rating por género
db.peliculas.aggregate([
  { $group: { _id: "$genero", promedio_rating: { $avg: "$rating" } } }
])

// 3. Ranking de películas mejor calificadas
db.peliculas.aggregate([
  { $sort: { rating: -1 } }
])
