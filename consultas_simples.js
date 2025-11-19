// 1. Películas de género Acción
db.peliculas.find({ genero: "Acción" })

// 2. Películas estrenadas después del año 2010
db.peliculas.find({ anio: { $gt: 2010 } })

// 3. Películas con rating mayor a 8
db.peliculas.find({ rating: { $gt: 8 } })
