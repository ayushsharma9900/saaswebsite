@echo off
echo.
echo ╔══════════════════════════════════════════════════════════════════╗
echo ║                                                                  ║
echo ║              Pushing to GitHub: ayushsharma9900                 ║
echo ║                                                                  ║
echo ╚══════════════════════════════════════════════════════════════════╝
echo.
echo Repository: https://github.com/ayushsharma9900/saas-project
echo.
echo Running git commands...
echo.

git remote add origin https://github.com/ayushsharma9900/saas-project.git
git branch -M main
git push -u origin main

echo.
echo ✅ Code pushed to GitHub!
echo.
echo Next: Deploy to Vercel
echo   1. Go to https://vercel.com
echo   2. Sign in with GitHub
echo   3. Import 'saas-project' repository
echo   4. Add environment variables
echo   5. Deploy!
echo.
pause
