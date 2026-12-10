Este archivo es una guia paso a paso de los comandos utilizados para la restauracion del proyecto, lo creo debido a futuros incovenientes y para realizar un registro de comandos utiles

Para ver la diferencia entre las ramas Juan y funcional utilice el comando:

```js
$archivos = @(
  "Backend/src/controllers/authController.js",
  "Backend/src/routes/authRoutes.js",
  "Frontend/src/pages/Login.jsx",
  "Backend/index.js",
  "Backend/app.js",
  "Backend/package.json"
)

"# Lote 1 - Diff funcional..Juan`n" | Out-File diff_lote1.md -Encoding utf8

foreach ($f in $archivos) {
  "`n## $f`n" | Out-File diff_lote1.md -Append -Encoding utf8
  '```diff' | Out-File diff_lote1.md -Append -Encoding utf8
  git diff funcional..Juan -- $f | Out-File diff_lote1.md -Append -Encoding utf8
  '```' | Out-File diff_lote1.md -Append -Encoding utf8
}
```
debido a que ese comando crea un archivo .md separado por secciones de los apartados que analice en busca de diferencias

>NOTA: realice el seguimiento en base a prioridad, razon por la cual use un comando que crea el .md con esta informacion.

seguido de eso ejecute otro comando para obtener el segundo lote en base a la prioridad 

```js
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$archivos = @(
  "Backend/src/controllers/PresupuestosController.js",
  "Backend/src/controllers/Notificacionescontroller.js",
  "Backend/src/controllers/ReportesController.js",
  "Backend/src/controllers/dashboardController.js",
  "Backend/src/routes/noticiasRoutes.js",
  "Backend/src/service/OperacionesMovilesService.js",
  "Backend/src/service/validaciones.js",
  "Backend/src/service/jobs/EliminacioncuentasJob.js",
  "Backend/src/service/jobs/UmbralesJob.js",
  "Backend/src/service/jobs/VencimientosJob.js"
)

"# Lote 2 - Diff funcional..Juan`n" | Out-File diff_lote2.md -Encoding utf8
foreach ($f in $archivos) {
  "`n## $f`n" | Out-File diff_lote2.md -Append -Encoding utf8
  '```diff' | Out-File diff_lote2.md -Append -Encoding utf8
  git diff funcional..Juan -- $f | Out-File diff_lote2.md -Append -Encoding utf8
  '```' | Out-File diff_lote2.md -Append -Encoding utf8
}
```
