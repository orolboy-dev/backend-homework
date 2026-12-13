# Express Middleware & Pipeline

## Pipeline tartibi
`requestContext -> express.json -> requireJson -> validatePreview -> POST /api/previews handler`

## Savol: Agar middleware ichida na next(), na res.json() chaqirilsa nima sodir bo‘ladi?
So‘rov shu middleware ichida to‘xtab qoladi va zanjirdagi keyingi middleware yoki routega o‘tmaydi. Natijada mijoz (Postman yoki brauzer) javob kutib turadi va vaqt o‘tib timeout xatosi yuz beradi.
