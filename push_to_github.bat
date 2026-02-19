@echo off
echo ====================================
echo Checking Git Installation...
echo ====================================

set PATH=%PATH%;C:\Program Files\Git\cmd;C:\Program Files\Git\bin

git version
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not found! Please install Git first.
    pause
    exit /b 1
)

echo.
echo ====================================
echo Initializing Git Repository...
echo ====================================
git init

echo.
echo ====================================
echo Adding all files...
echo ====================================
git add .

echo.
echo ====================================
echo Creating initial commit...
echo ====================================
git commit -m "Initial commit - Call Management System"

echo.
echo ====================================
echo Setting branch to main...
echo ====================================
git branch -M main

echo.
echo ====================================
echo Adding remote origin...
echo ====================================
git remote add origin https://github.com/mythilijaikumar2-crypto/call-management-system.git 2>nul
git remote set-url origin https://github.com/mythilijaikumar2-crypto/call-management-system.git

echo.
echo ====================================
echo Pushing to GitHub...
echo ====================================
git push -u origin main

echo.
echo ====================================
if %ERRORLEVEL% EQU 0 (
    echo SUCCESS! Project pushed to GitHub!
    echo https://github.com/mythilijaikumar2-crypto/call-management-system
) else (
    echo Push failed. You may need to authenticate.
    echo Try: git push -u origin main
)
echo ====================================
pause
