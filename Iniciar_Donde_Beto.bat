@echo off

echo ===================================
echo Sistema Donde Beto
echo ===================================
echo.
echo Si Apache y MySQL no estan iniciados,
echo iniciarlos desde XAMPP.
echo.

start "" "C:\xampp\xampp-control.exe"

timeout /t 5

start http://localhost/donde_beto_final/inicio.html

exit